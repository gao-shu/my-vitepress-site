# 01 模型接入与管理

> 这一篇是我把模型接入从「调通一家 API」吃到「统一服务层」的完整总结：注册表、参数、超时重试、降级、流式、算钱，一套底座。我的结论很直接——**封装不是多包一层函数，而是把厂商差异、失败处理和成本观测挡在业务之外，让业务方彻底无感。**

## 我的一句话理解

所有 AI 应用的入口都在这一层。我的做法是让业务代码只依赖「模型服务」这个接口，不碰 OpenAI、DeepSeek 或通义千问；换模型、降级、重试、限流、算钱全部在这一层消化。这套底座搭好之后，后面做 Prompt、RAG、Agent 都是站在它上面，不用返工。

## 我为什么先做这一层

回头看，这一层解决的是四类让我吃过亏的问题：

- 每个业务模块各写一套 HTTP 调用 → Key 散落、参数不一致，出问题不知道去哪查。
- 只用一家模型 → 厂商涨价、限流、宕机时整个应用跟着停摆。
- 调用量一大 → Token 花在哪、哪个功能最费钱，全是一笔糊涂账。
- 输出时快时慢 → 用户盯着空白页面等十几秒，体验直接崩掉。

## 我梳理的核心概念

| 概念 | 我的理解 |
|------|----------|
| LLM API | 通过 HTTP 调用大模型的标准方式，主流多为 OpenAI 兼容格式 |
| 统一接口封装 | 对上层暴露一套方法（如 `chat()` / `stream()`），底层适配不同厂商 |
| 多模型管理 | 模型注册表：模型名、厂商、base_url、Key、价格、上下文窗口、能力标签 |
| 参数管理 | Temperature、max_tokens、top_p、上下文窗口等统一配置与校验 |
| 流式输出 SSE | Server-Sent Events，模型一边生成一边把增量文本推给前端 |
| 降级 | 主模型失败 / 超时 / 限流时切到备用模型，保证可用 |
| 重试 | 对超时、429、5xx 做有限次指数退避重试，幂等场景才重试 |
| 成本统计 | 记录每次调用的输入/输出 Token、模型、耗时，换算成费用 |

## 我实际用的几个参数

| 参数 | 作用 | 我的取值 |
|------|------|----------|
| `temperature` | 随机性。越低越稳定，越高越发散 | 结构化输出 0～0.3；创作类 0.7～1.0 |
| `max_tokens` | 限制输出长度 | 按场景设上限，别放任无限生成 |
| 上下文窗口 | 模型一次能看的最大 Token 数 | 不是越大越好，越长越贵越慢 |
| `stream` | 是否流式返回 | 面向用户的对话默认开流式 |
| `top_p` | 采样范围 | 一般保持默认，只调 temperature 一个就够 |

> 我踩过的一个坑：temperature 和 top_p 同时乱调，效果变差还不知道是谁的问题。后来的纪律是——先固定一个。

## 我最终定下的架构

```text
业务模块（对话 / 摘要 / 剧本生成 / ...）
        │
        ▼
  ModelService 统一接口
  ├── 模型注册表（model → provider / key / price / window）
  ├── 参数校验与默认值
  ├── 调用：超时 + 重试 + 流式
  ├── 降级：主模型失败 → 备用模型
  └── 记录：Token / 耗时 / 成本 / 错误
        │
        ▼
  Provider 适配器（OpenAI / DeepSeek / 通义 / 本地模型）
```

## 我的落地顺序：五步搭起来

1. **先调通一家**：用 curl 或官方 SDK 跑通一次，亲眼看到真实响应和错误码，不靠文档想象。
2. **包一层统一接口**：定义 `chat(messages, model, **params)`，把厂商差异挡在里面。
3. **加流式输出**：用 SSE 把增量内容推给前端，体验差别非常明显。
4. **加超时、重试、降级**：超时设 30～60s；429/5xx 指数退避重试 2～3 次；主模型挂了切备用。
5. **记 Token 和成本**：每次调用落一条记录，按功能 / 用户 / 模型汇总。

## 我沉淀的代码骨架

```python
import os, time, logging
from openai import OpenAI

log = logging.getLogger("model")

# 模型注册表：新增模型只改这里
MODELS = {
    "deepseek-chat": {
        "base_url": "https://api.deepseek.com",
        "api_key": os.environ["DEEPSEEK_API_KEY"],
        "input_price": 0.002,   # 元 / 千 token（示意，按实际价格改）
        "output_price": 0.008,
    },
    "qwen-plus": {
        "base_url": "https://dashscope.aliyuncs.com/compatible-mode/v1",
        "api_key": os.environ["DASHSCOPE_API_KEY"],
        "input_price": 0.004,
        "output_price": 0.012,
    },
}

class ModelService:
    def __init__(self):
        self._clients = {}

    def _client(self, model: str) -> OpenAI:
        if model not in self._clients:
            cfg = MODELS[model]
            self._clients[model] = OpenAI(
                base_url=cfg["base_url"], api_key=cfg["api_key"], timeout=60.0
            )
        return self._clients[model]

    def chat(self, model: str, messages: list, temperature: float = 0.3, **kwargs) -> str:
        start = time.time()
        try:
            resp = self._client(model).chat.completions.create(
                model=model, messages=messages, temperature=temperature, **kwargs
            )
        except Exception as e:
            log.exception("model call failed: %s", model)
            raise
        usage = resp.usage
        cost = (
            usage.prompt_tokens * MODELS[model]["input_price"]
            + usage.completion_tokens * MODELS[model]["output_price"]
        ) / 1000
        log.info("model=%s in=%s out=%s cost=%.4f elapsed=%.2fs",
                 model, usage.prompt_tokens, usage.completion_tokens, cost, time.time() - start)
        return resp.choices[0].message.content
```

> 我的纪律：重试和降级不写进业务里，而是在 `ModelService` 外层套重试装饰器，失败后按配置的 fallback 链换模型再调一次。业务代码永远只看到「成功返回」或「明确的失败」。

## 我对流式输出的理解

```text
用户提问 → 后端调用 stream=True → 模型逐段返回 delta
        → 后端转成 SSE（data: {"delta": "..."}）→ 前端逐字渲染
        → 结束后补一条 usage / 完成事件
```

两个细节我特意处理过：流式过程中也要能统计 Token（结束时取 usage 或按估算）；客户端断开要及时取消上游请求，否则白花钱。

## 我在切换、降级、重试上的判断

| 机制 | 什么时候用 | 我的注意点 |
|------|------------|------------|
| 切换 | 不同任务选不同模型（便宜模型做分类，强模型做创作） | 能力差异要实测，不要只看价格 |
| 降级 | 主模型超时 / 429 / 5xx | 备用模型要提前验证过 Prompt 兼容性 |
| 重试 | 网络抖动、限流 | 只对可重试错误重试；非幂等操作要小心重复 |
| 熔断 | 连续失败达到阈值 | 防止一直打一个挂掉的模型拖垮请求 |

## 我踩过并已修正的坑

- **早期误解：封装就是再包一层函数。** 后来才明白真正的封装是隔离「厂商差异 + 失败处理 + 成本观测」，业务方完全不感知。
- **坑：把 API Key 写在前端或仓库里。** 现在的纪律是 Key 只在后端环境变量里，绝不进前端。
- **坑：不设超时。** 默认超时可能很长，一次卡死就拖垮整个请求。
- **坑：重试所有错误。** 400 参数错误重试多少次都是错；只重试超时、429、5xx。
- **坑：忽略上下文窗口。** 历史消息越滚越长，最后超限报错或悄悄变贵；要做截断 / 摘要。
- **坑：只统计 Token 不统计成本。** 不同模型单价差很多，必须按模型分别计价。

## 我判断这一层做没做到位的标准

不看"概念懂不懂"，看它能不能扛事：

1. 换一家模型，业务代码改的地方是零或一处配置。
2. 主模型限流 / 挂掉，请求能自动走备用链，业务无感。
3. 任意一个功能，能立刻查出它今天花了多少钱、调用了哪几个模型。
4. 超时、重试、降级都有明确日志，出问题能定位到具体模型和错误码。

**我沉淀下来的产物**：一个 `ModelService`，支持多家模型、流式输出、超时重试、失败降级、Token 与成本日志，外加一份真实的调用记录样例。这些是我在项目里反复用、反复改出来的，不是照着文档抄的骨架。

## 对应我的项目

- 多 Agent 剧本创作平台：不同 Agent 用不同模型 / 参数，统一走模型服务。
- 短剧视频创作平台：文本模型 + 多模态模型统一接入，调用成本单独统计。
- 知识库问答：问答模型与 Embedding 模型分开管理。

## 下一步

[02 Prompt 工程](/ai/personal/ai-dev/02-prompt) —— 模型这一层稳了，接下来是同一套体系里怎么让模型稳定按业务要求输出。

返回：[AI 应用开发 · 总览](/ai/personal/ai-dev/)
