# AI 赋能 · 总览

两条线，不混写：

| 线 | 给谁 | 解决什么 |
|----|------|----------|
| **企业 · 洛阳本地** | 本地中小企业 | 该不该上 AI、落在提效 / 智能化 / 创新哪条、怎么试点 |
| **个人 · 我自己** | 我 | 职业、学习、商业、生活里怎么用 AI |

场景细文在侧栏；本页只建判断框架。

---

## 企业 · 洛阳本地

### 为什么需要 AI

多数中小企业不缺系统（ERP / 进销存 / OA / MES），缺的是：**会办事的人太少，而且难复制。**

- **人效**：查资料、对账、写说明、跟异常——事不难，每天重复几十次  
- **经验**：制度在文档里，真正好用的在老师傅脑子里  
- **决策**：数在系统里，会前靠人导 Excel  

AI 补的是「理解非结构化信息、辅助判断、缩短从问题到动作」这一层——**叠在现有系统之上，不是另造一套。**

### 和信息化有什么区别

| 维度 | 传统信息化 | AI |
|------|-----------|-----|
| 擅长 | 流程固化、记录、规则执行 | 理解、模糊检索、草稿与建议 |
| 输入 | 表单、明确字段 | 文档、对话、图像、日志 |
| 输出 | 报表、状态流转 | 摘要、问答、异常解释、草稿 |
| 失败 | 流程走不通、数据不准 | 幻觉、越权、难验收 |

| 手段 | 适合 | 不适合硬扛 |
|------|------|-----------|
| 传统软件 | 规则清、要留痕对账 | 「这句话什么意思」 |
| RPA | 界面稳、步骤重复 | 规则靠语境、界面常改 |
| AI | 文档/图像/口语理解 | 强实时控制、无证据的最终裁定 |

组合用法：AI 理解 → 规则 / API / RPA 回写。

### 三大方向

| 方向 | 目标 | 快速判断 |
|------|------|----------|
| **提效** | 原来的事更快更省 | 「以前就在做，只是慢 / 贵 / 易错」 |
| **智能化** | 看懂、问清、辅助判断 | 「核心是理解信息与辅助决策」 |
| **创新** | 新能力 / 新产品 / 新收入 | 「以前做不到，或能卖出去」 |

第一期只选一个主目标，否则验收指标会打架。

### 场景地图

**提效** → 侧栏「AI 企业 — 提效」

| 主题 | 深入 |
|------|------|
| 文档与资料 | [文档自动化](/ai/enterprise/02-efficiency/document-automation) |
| 报表整理 | [报表自动化](/ai/enterprise/02-efficiency/data-reporting) |
| 办公内容 | [办公内容](/ai/enterprise/02-efficiency/office-content) |
| 客服沟通 | [客服提效](/ai/enterprise/02-efficiency/customer-service) |
| 流程审批 | [流程自动化](/ai/enterprise/02-efficiency/process-automation) |
| 多系统搬运 | [多系统协同](/ai/enterprise/02-efficiency/multi-system) |

**智能化** → 侧栏「AI 企业 — 智能化」

| 主题 | 深入 |
|------|------|
| 企业知识 | [知识](/ai/enterprise/01-intelligence/knowledge) |
| 经营数据 | [经营数据](/ai/enterprise/01-intelligence/business-data) |
| 生产制造 | [生产制造](/ai/enterprise/01-intelligence/manufacturing) |
| 设备运维 | [设备运维](/ai/enterprise/01-intelligence/equipment) |
| 视觉质检 | [视觉](/ai/enterprise/01-intelligence/vision) |

**创新** → 侧栏「AI 企业 — 创新」

| 主题 | 深入 |
|------|------|
| 新产品新服务 | [新产品](/ai/enterprise/03-innovation/new-products) |
| 客户运营 | [客户运营](/ai/enterprise/03-innovation/customer-ops) |
| 个性化 | [个性化](/ai/enterprise/03-innovation/personalization) |
| 新业务模式 | [新业务模式](/ai/enterprise/03-innovation/new-business-models) |

### 与 ERP / MES / CRM 怎么结合

业务系统管**记录与流程**；AI 管**理解、加速与助手**。

1. **读**（权限内）：主数据、单据、文档、日志  
2. **理解 / 生成**：问答、摘要、差异、草稿  
3. **回写（可选）**：须审计；关键动作要人确认  

主数据差时，AI 会放大错误。系统边界见 [企业数字化场景](/scenarios/enterprise-digital/)。

### 落地条件

| 条件 | 要问清 | 中小企业现实 |
|------|--------|-------------|
| 数据 | 能访问？脏不脏？权限？ | 无仓库也能做：锁定只读或一类文档 |
| 流程 | 「怎样算做对」说得清吗？ | 先写 20 道验收题，再谈平台 |
| 组织 | 有业务 Owner + 技术对接？ | 单方推动容易烂尾 |
| 基建 | 公有 / 专有 / 私有？谁拍板？ | 第一期选合规内最小方案 |

::: warning 常见坑
第一期不要做「全公司 AI 中台」。有效路径：**一个场景 · 一批数据 · 一套题 · 一个 Owner**。
:::

### 怎么选第一枪

五维打分（高/中/低）：痛点 · 数据就绪 · 验证成本 · 合规 · 可复制。取交集。

| 画像 | 更常第一枪 |
|------|-----------|
| 资料多、问人多 / 单据堆人 | [文档](/ai/enterprise/02-efficiency/document-automation) 或 [知识](/ai/enterprise/01-intelligence/knowledge) |
| 已有 ERP、经营靠 Excel | [经营数据](/ai/enterprise/01-intelligence/business-data) |
| 有维修记录、故障重复 | [设备](/ai/enterprise/01-intelligence/equipment) / [制造](/ai/enterprise/01-intelligence/manufacturing) |
| 已有对外产品线要加卖点 | [创新](/ai/enterprise/03-innovation/new-products) |

**不当第一枪：** 强实时控制；无标注全检；无 Owner 的大而全知识库；无字典的全库 Text-to-SQL。

### 从调研到试点

```text
调研定义 → 归类指标 → 盘点数据 → 选型
    → 最小试点 → 验证复盘 → 推广运维
```

| 阶段 | 产出 | 避坑 |
|------|------|------|
| 调研 | 一页问题说明书 | 一上来比模型 |
| 归类 | 主目标 + 可量化指标 | 「提升智能化」无法验收 |
| 盘点 | 数据 / 权限 / 主数据风险 | 假设「系统里都有」 |
| 选型 | 外采 / 自建 / 混合 | 先买平台再找场景 |
| 试点 | 小范围、可回滚 | 第一期全组织推广 |
| 复盘 | 题库 / 对账 / 去留 | 只看演示 |

---

## 个人 · 我自己

四个模块进侧栏「AI 个人」；提示词按用途挂在对应模块下。

| 模块 | 分类 | 干什么 |
|------|------|--------|
| [职业发展](/ai/personal/career/) | [AI 编程](/ai/personal/career/ai-coding) · [求职规划](/ai/personal/career/job-planning) | 写代码提效；简历与岗位 |
| [学习成长](/ai/personal/growth/) | [技术](/ai/personal/growth/tech-learning) · [英语](/ai/personal/growth/english) · [知识管理](/ai/personal/growth/knowledge-mgmt) | 学技术、练英语、管笔记 |
| [商业探索](/ai/personal/income/) | [商业研究](/ai/personal/income/business-research) · [产品服务](/ai/personal/income/product-service) · [内容运营](/ai/personal/income/content-ops) · [经营管理](/ai/personal/income/business-mgmt) | 挖需求、做交付、内容与经营 |
| [生活管理](/ai/personal/life/) | [个人](/ai/personal/life/personal-mgmt) · [家庭](/ai/personal/life/family-mgmt) · [辅助决策](/ai/personal/life/decision-assist) | 时间目标、家庭事务、重要决策 |
| [AI 应用开发](/ai/personal/ai-dev/) | 八大核心模块：模型接入 · Prompt · RAG · Agent · Workflow · MCP · 多模态 · 工程化 | 从学习者视角系统梳理 AI 应用开发知识体系 |

提示词总库：[提示词库](/ai/prompts/)（挂在学习成长）  
洛阳业务（非 AI）：[解决方案](/scenarios/)
