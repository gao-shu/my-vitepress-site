# 05 Workflow 工作流编排

> 把复杂业务拆成多个节点，按设定好的流程执行：可暂停、可恢复、可重试、可人工审核。
> 我的体会：**Workflow 的价值不在「能跑通」，而在「跑一半挂了能接着跑，每一步都可控可查」。**

## 我的一句话理解

用有向无环图（DAG）或状态机描述业务流程：节点负责单一职责，节点之间靠明确的输入输出传递数据，由执行引擎处理依赖、分支、并行、重试和状态持久化。

## 它解决什么问题

- 一个任务要串好几个步骤（如：剧本 → 分镜 → 画面 → 配音 → 合成），中间某步失败不想从头再来。
- 需要并行执行多个节点、根据结果走不同分支。
- 长耗时任务需要暂停、等待人工确认后再继续。
- 流程经常改，需要版本管理，不能改一次就全乱。

## 核心概念（先搞懂这几个词）

| 概念 | 我的理解 |
|------|----------|
| 工作流设计 | 把业务拆成节点和依赖关系，定义输入输出 |
| 节点定义 | 每个节点的类型、参数、输入来源、输出结构 |
| 节点执行器 | 真正执行节点逻辑的代码，统一接口，便于替换 |
| 节点输入输出 | 节点只从声明的输入取数，产出明确结构的输出 |
| 节点依赖关系 | 谁必须在谁之前完成（DAG 边） |
| 条件分支 | 根据上游输出走不同节点（if / switch） |
| 循环 | 对列表逐项执行（如逐镜生成画面） |
| 并行 | 无依赖的节点同时跑，缩短总耗时 |
| 流程状态管理 | 每个节点 / 每个实例的状态落库：待执行、运行中、成功、失败、跳过 |
| 暂停、恢复、重试 | 实例可中断保存现场，恢复时从断点继续；失败节点可单独重试 |
| 人工审核节点 | 流程停在某节点等人确认 / 修改后再继续 |
| 工作流版本管理 | 流程定义有版本号，运行中的实例绑定其启动时的版本 |

## 一个典型流程长什么样

以短剧/漫剧创作为例：

```text
剧本输入
   ↓
[剧本解析] ──→ [分镜拆解] ──→ [角色一致性检查]
                                  ↓
                    ┌─────────────┴─────────────┐
                    ↓（并行）                     ↓（并行）
              [逐镜画面生成]                 [逐镜配音 TTS]
                    └─────────────┬─────────────┘
                                  ↓
                            [人工审核节点]
                                  ↓
                            [视频合成] → [成片验收]
```

失败场景：第 12 镜画面生成失败，只重试第 12 镜，前面 11 镜的结果保留，这就是 Workflow 要解决的问题。

## 节点执行器的统一接口

我的做法是让所有节点实现同一套接口，引擎不关心节点内部用了什么模型：

```python
from dataclasses import dataclass

@dataclass
class NodeResult:
    output: dict
    status: str = "success"   # success / failed / waiting_human

class Node:
    name: str
    def run(self, inputs: dict, ctx: dict) -> NodeResult:
        raise NotImplementedError

class ShotImageNode(Node):
    name = "shot_image"
    def run(self, inputs: dict, ctx: dict) -> NodeResult:
        prompt = build_image_prompt(inputs["shot"], inputs["character_ref"])
        url = image_api.generate(prompt, seed=ctx.get("seed"))
        return NodeResult(output={"image_url": url})
```

## 流程定义长什么样（示意）

```yaml
id: short-drama-pipeline
version: 3
nodes:
  - id: parse_script
    type: script_parse
    input: { script: "${trigger.script}" }
  - id: split_shots
    type: shot_split
    depends_on: [parse_script]
    input: { script: "${nodes.parse_script.output.text}" }
  - id: gen_images
    type: shot_image
    for_each: "${nodes.split_shots.output.shots}"   # 循环
    input: { shot: "${item}", character_ref: "${trigger.character_ref}" }
  - id: human_review
    type: human_review                              # 人工审核节点
    depends_on: [gen_images]
  - id: compose_video
    type: video_compose
    depends_on: [human_review]
```

## 状态管理与恢复：我重点要练的部分

| 状态 | 含义 |
|------|------|
| pending | 等待依赖完成 |
| running | 正在执行（记录开始时间、执行实例） |
| success | 成功，输出已落库 |
| failed | 失败，记录错误与重试次数 |
| waiting_human | 等待人工审核 |
| skipped | 条件分支未命中，跳过 |

要点：

- **每个节点的输出都要持久化**，恢复时直接读历史输出，不重跑已成功的节点。
- **幂等**：重试同一个节点不能产生重复副作用（如重复扣费、重复生成文件）。
- **实例绑定流程版本**：升级流程定义不影响正在跑的实例。
- **超时与心跳**：长任务要有进度回报，避免卡死在 running。

## 条件分支、循环、并行

- 分支要显式声明条件，不要让节点内部偷偷决定走哪条路。
- 循环要有单项失败策略：跳过继续 / 整体失败 / 重试 N 次。
- 并行要控制并发上限，避免同时打爆下游模型 API 限流。
- 汇聚节点要能处理「部分并行节点失败」的情况。

## 人工审核节点怎么做

- 节点状态置为 `waiting_human`，把待审核内容与上下文暴露给前端。
- 审核动作：通过 / 驳回 / 修改后通过，结果写回节点输出。
- 审核通过后由引擎从该节点继续推进，不需要重跑上游。
- 记录审核人、时间、意见，方便追溯。

## 常见坑 & 我的误解

- **误解：Workflow 就是写一串函数调用。** 真正的 Workflow 引擎要解决状态、依赖、恢复、并发和版本。
- **坑：节点之间直接共享全局变量。** 数据流必须通过声明的输入输出，否则无法重跑和排查。
- **坑：不持久化中间结果。** 一失败就重头来，长耗时任务根本没法用。
- **坑：重试不幂等。** 重试一次多扣一次钱。
- **坑：流程定义和运行实例不隔离版本。** 改流程把线上跑着的实例搞挂。
- **坑：一开始就做可视化拖拽编辑器。** 先把执行引擎和状态模型做对。

## 学到什么程度算过关

**自测：**

- DAG 里节点依赖怎么判断、怎么并行？
- 某个节点失败了，怎么做到只重试它、不重跑前面？
- 人工审核节点暂停后，恢复时从哪继续？
- 为什么节点输出要持久化？为什么重试要幂等？
- 流程升级时，正在运行的实例怎么办？

**最小交付物：** 一个包含 4～5 个节点（含并行、循环、人工审核）的工作流引擎 Demo，支持失败节点单独重试和断点恢复。

## 对应我的项目

- 短剧 / 漫剧视频创作平台：剧本 → 分镜 → 画面 → 配音 → 合成 → 验收，就是典型长流程 Workflow，正好练状态管理、断点恢复、并行和异步任务。
- 多 Agent 剧本创作平台：Agent 之间的固定协作步骤也可以用 Workflow 编排。

## 下一步

[06 MCP 与外部工具集成](/ai/personal/ai-dev/06-mcp-tools) —— 流程和 Agent 都需要调外部能力，接下来学怎么把工具接得规范、安全。

返回：[AI 应用开发 · 总览](/ai/personal/ai-dev/)
