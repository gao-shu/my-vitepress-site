# 04 RAG 应用开发

> 这一篇是我把 RAG 从「流程和原理」落成「能跑的代码」的开发笔记。我的原则：**先跑通一条最小链路，再逐个环节加能力**——知识库、检索、Prompt、多轮、流式、引用、拒答，每加一个都能单独验证。

## 1. RAG 应用基本架构

```text
API 层（FastAPI）
 ├─ POST /kb/{kb_id}/documents   上传/导入文档 → 投递异步解析任务
 ├─ GET  /kb/{kb_id}/tasks/{id}  查询解析/入库进度
 ├─ POST /chat                   问答（支持 stream=true 流式）
 └─ GET  /kb/{kb_id}/documents   文档列表
        │
应用层   IngestionService（解析/切片/向量化/入库）
        RetrievalService（改写/召回/Rerank/过滤）
        AnswerService（组装 Prompt/生成/引用/拒答）
        │
能力层   Parser · Splitter · Embedder · VectorStore · KeywordIndex · Reranker · LLM
        │
基础设施 数据库（文档/元数据/任务）· 向量库 · Redis（缓存/队列）· 对象存储（原始文件）
```

分层的目的就一个：**业务代码不直接碰厂商 SDK 和向量库 API**，换模型、换向量库只改适配器。

## 2. 知识库创建与文档导入

**知识库**是一组文档 + 配置（Embedding 模型、切片参数、检索参数、权限范围）的集合。

我的最小设计：

| 表/对象 | 关键字段 |
|---------|----------|
| knowledge_base | id, name, embedding_model, chunk_size, chunk_overlap, owner, dept |
| document | id, kb_id, filename, source_url, status, version, content_hash, updated_at |
| chunk | chunk_id, doc_id, kb_id, text, title_path, meta, embedding |
| ingestion_task | id, doc_id, status, error, retries, created_at |

导入流程：上传文件 → 存原始文件 → 写 document 记录（status=pending）→ 投递异步任务 → 解析/切片/向量化/入库 → 更新 status=ready。

**关键点**：

- 同一文档重复导入时，用 `content_hash` 判断内容有没有变，没变就跳过。
- 文档删除 / 更新时，要同步删掉对应的 chunk 和向量。
- 文档带权限标签（部门、密级、角色），入到 chunk 的元数据里。

## 3. 文档处理与向量化

```python
def ingest_document(doc, kb):
    text = parse(doc.path, doc.content_type)          # 解析
    chunks = split(text, kb.chunk_size, kb.chunk_overlap)  # 切片（带标题路径）
    if not chunks:
        raise ValueError("解析结果为空")
    # 先删旧 chunk，再写新 chunk（幂等）
    vector_store.delete_by_doc(doc.id)
    vectors = embed_batch([c.text for c in chunks])
    vector_store.upsert([
        {"chunk_id": c.chunk_id, "doc_id": doc.id, "kb_id": kb.id,
         "text": c.text, "meta": {**c.meta, **doc.permissions},
         "vector": v}
        for c, v in zip(chunks, vectors)
    ])
    keyword_index.add(doc.id, chunks)
```

**我踩过的坑**：

- 解析返回空文本（扫描件没 OCR）却照样入库，知识库里全是空片段——入库前必须校验。
- 切片后没有带标题路径，检索命中后模型不知道这段属于哪一章。
- 批量向量化失败时整批重试，已成功的部分重复写入——用 `chunk_id` 做幂等。

## 4. 检索接口开发

```python
def retrieve(kb_id: str, query: str, user, top_k: int = 5) -> list[Hit]:
    # 1. 权限过滤条件（必须下推到检索阶段）
    flt = {"kb_id": kb_id, "dept": {"$in": user.allowed_depts},
           "level": {"$lte": user.clearance}}

    # 2. 双路召回
    vec_hits = vector_store.search(embed(query), top_n=20, filter=flt)
    kw_hits = keyword_index.search(kb_id, query, top_n=20, filter=flt)

    # 3. RRF 融合去重
    fused = rrf_fuse([h.chunk_id for h in vec_hits],
                     [h.chunk_id for h in kw_hits], top_n=20)
    candidates = load_chunks([cid for cid, _ in fused])

    # 4. Rerank 精排，取 Top-K
    return rerank(query, candidates, top_k=top_k)
```

**接口设计要点**：

- 返回结构固定：`{"hits": [{"chunk_id", "text", "score", "meta"}], "latency_ms": ...}`，方便上层复用和评测。
- 权限条件在检索函数内部强制拼上，**不依赖调用方传**。
- 加超时和降级：Rerank 超时就退回融合排序，关键词索引挂了就只用向量检索。

## 5. Prompt 与上下文构建

```python
SYSTEM = """你是企业知识库助手。只能依据【参考资料】回答。
- 资料里没有答案时，直接说「根据现有资料无法确认」，不要编造。
- 每个结论后用 [编号] 标注来源。
- 回答尽量简洁，先给结论再给依据。"""

def build_prompt(question: str, hits: list[Hit]):
    context = "\n\n".join(
        f"[{i+1}] （来自《{h.meta['title']}》）\n{h.text}"
        for i, h in enumerate(hits)
    )
    user = f"【参考资料】\n{context}\n\n问题：{question}"
    return [{"role": "system", "content": SYSTEM},
            {"role": "user", "content": user}]
```

**注意点**：

- 片段带来源标题和编号，模型引用时才写得对。
- 控制总长度：按 token 预算截断，优先保留排在前面的片段。
- 没有检索到任何片段时，**直接拒答，不调模型**。

## 6. 多轮对话

多轮的关键是「问题改写」和「历史裁剪」：

```python
def condense(question, history, llm):
    if not history:
        return question
    recent = history[-6:]  # 只带最近几轮
    prompt = (
        "根据对话历史，把用户最新问题改写成不依赖上下文、可独立检索的问题。"
        "保留原始关键词，只输出改写后的问题。\n\n"
        + "\n".join(f"{m['role']}: {m['content']}" for m in recent)
        + f"\nuser: {question}"
    )
    return llm.chat(prompt).strip() or question
```

- 检索用改写后的问题；**生成回答用原始问题 + 最近历史 + 本次检索片段**。
- 历史只保留最近 N 轮，避免上下文无限增长。
- 改写结果和原始问题都留着，改写效果差时可以回退原问题再检索一次。

## 7. 流式输出

问答接口支持 SSE，让用户先看到字：

```python
from fastapi.responses import StreamingResponse

@app.post("/chat")
async def chat(req: ChatRequest, user=Depends(auth)):
    hits = retrieve(req.kb_id, req.question, user)
    if not hits:
        return {"answer": "根据现有资料无法确认。", "sources": []}
    messages = build_prompt(req.question, hits)
    def gen():
        for delta in llm.stream(messages):
            yield f"data: {json.dumps({'delta': delta}, ensure_ascii=False)}\n\n"
        yield "data: [DONE]\n\n"
    if req.stream:
        return StreamingResponse(gen(), media_type="text/event-stream")
    return {"answer": llm.chat(messages), "sources": to_sources(hits)}
```

**注意点**：流式下错误要能在流内返回（如 `data: {"error": ...}`），不能等流结束才报错；引用来源可以在首帧或结束帧一次性下发。

## 8. 引用溯源与无答案拒答

**引用溯源**：回答里的 `[n]` 必须能映射回真实 chunk。

```python
def with_citations(reply: str, hits: list[Hit]) -> dict:
    used = [int(n) for n in re.findall(r"\[(\d+)\]", reply)]
    valid = [n for n in used if 1 <= n <= len(hits)]
    return {
        "answer": reply,
        "sources": [
            {"index": n, "doc_id": hits[n-1].doc_id, "title": hits[n-1].meta["title"],
             "text": hits[n-1].text, "chunk_id": hits[n-1].chunk_id}
            for n in sorted(set(valid))
        ],
    }
```

**无答案拒答**两层兜底：

1. 检索层：没有片段或最高分低于阈值 → 直接返回拒答，不调模型。
2. 生成层：Prompt 明确要求「资料里没有就说无法确认」；模型仍可能硬答，可用二次校验（判断答案是否被片段支持）。

我坚持的原则：**拒答比编造正确得多**，宁可说不知道，也不许模型自由发挥。

## 9. Python 实现基本 RAG 应用

把上面的片段串起来，最小可运行结构如下（真实项目里把 `embed`、`llm`、`vector_store` 换成具体实现）：

```python
# rag_min.py —— 最小 RAG 应用骨架
class RAGApp:
    def __init__(self, embed, llm, vector_store, keyword_index, reranker):
        self.embed, self.llm = embed, llm
        self.vs, self.kw, self.rr = vector_store, keyword_index, reranker

    # ---- 离线 ----
    def ingest(self, doc_id, text, meta, permissions, chunk_size=500, overlap=80):
        chunks = split_with_meta(text, doc_id, meta, chunk_size, overlap)
        self.vs.delete_by_doc(doc_id)
        vecs = self.embed.batch([c["text"] for c in chunks])
        for c, v in zip(chunks, vecs):
            c["vector"], c["meta"].update(permissions)
        self.vs.upsert(chunks)
        self.kw.add(doc_id, chunks)

    # ---- 在线 ----
    def ask(self, question, user, history=None, top_k=5):
        query = condense(question, history or [], self.llm)
        flt = build_permission_filter(user)
        vec = self.vs.search(self.embed.one(query), top_n=20, filter=flt)
        kw = self.kw.search(query, top_n=20, filter=flt)
        fused = rrf_fuse([h["chunk_id"] for h in vec], [h["chunk_id"] for h in kw])
        cands = self.vs.get_many([cid for cid, _ in fused])
        hits = self.rr.rerank(query, cands, top_k=top_k)
        if not hits:
            return {"answer": "根据现有资料无法确认。", "sources": []}
        reply = self.llm.chat(build_prompt(question, hits))
        return with_citations(reply, hits)
```

**我做的验证**：准备 10 个问题（5 个资料里有答案、3 个需要跨片段、2 个资料里没有），逐个检查检索命中、答案正确、引用正确、无答案时拒答。

## 我判断这一层做没做到位的标准

1. 能上传文档 → 解析入库 → 提问 → 得到带引用的答案，全链路跑通。
2. 流式输出可用，多轮追问能正确改写。
3. 资料里没有的问题稳定拒答，引用能点回原文片段。
4. 换角色提问，越权文档不会被检索到。

## 下一步

[05 RAG 效果优化](/ai/ai-dev/rag/05-optimization) —— 跑通之后，怎么让它答得更准、更省。

返回：[03 RAG 核心技术](/ai/ai-dev/rag/03-core-tech) · [AI 应用开发 · 总览](/ai/ai-dev/)
