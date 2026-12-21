# 后端工程总览

本站技术内容只服务两条线（与 [关于我](/about/) · [AI 赋能](/ai/) 一致）：

| 线 | 对象 | 后端要解决什么 |
|----|------|----------------|
| **洛阳本地市场** | 本地制造、贸易、配套中小企业 | 能交付、能维护的业务系统；再叠 AI 提效，不另起炉灶 |
| **个人** | 我自己的职业与产品 | AI 编程提效、工具链、可复用工作流；必要时远程/副业栈 |

这里不写「从零教一门语言」，只写：**在洛阳能干嘛、对我个人值不值、和别的语言怎么分工。**

上一级：[学习笔记 · 总览](/tech-system/)

---

## 洛阳本地市场长什么样

粗画像（中小企业为主，不是一线互联网）：

- **存量系统多**：CRM / ERP / OA / 进销存 / 轻量 MES；Java + Vue 最常见  
- **现场交付重**：车间、PDA、采集、联调；要能到现场收口  
- **编制紧、要人效**：缺的不是再上一套 ERP，而是查资料、对账、跟异常、写说明的人效——这是 [企业 AI](/ai/) 的切口  
- **岗位现实**：招人广告仍以 **Java 全栈 / 业务系统** 为主；纯 Go / 纯 AI 岗极少，多是「会 Java，再懂一点 Python/AI」

所以语言策略不是「追新」，而是：**本地交付用什么 → 我补什么 → 个人线练什么。**

---

## 五种语言：本地场景 × 个人用途

### Java — 本地主栈（优先）

| | |
|--|--|
| **洛阳场景** | MES / CRM / ERP / OA 定制；订单、库存、审批、多端（Web / PDA）；多数外包与驻场 |
| **典型栈** | Spring Boot + MyBatis/JPA + MySQL + Redis；前端常配 Vue |
| **对我** | 十年主线；面试与本地接单的「入场券」 |
| **判断** | **本地赚钱、面试、交付，默认先 Java。** 深度文挂在侧栏 Java 组 |

入口：[Java 五篇](./java/) · [基础总览](/java/base-overview) · [框架](/framework/overview)

### TypeScript（Node）— 全栈与端侧

| | |
|--|--|
| **洛阳场景** | 跟 Vue 同一语言；Electron 桌面端、车间看板、BFF/网关、设备侧轻服务；和前端一人扛全栈 |
| **典型栈** | Node / Nest 或 Express；Vite + Vue；Electron |
| **对我** | 全栈交付提速；个人工具与站点（本站也是这套） |
| **判断** | **本地「全栈」岗位的第二只手**；不是替代 Java 业务中台，是补端与联调 |

入口：[TypeScript 五篇](./nodejs/)

### Python — AI 与自动化（双线共用）

| | |
|--|--|
| **洛阳场景** | 企业 AI 落地胶水层：对接大模型、文档/知识问答、报表助手、脚本批处理；叠在现有 Java 系统之上 |
| **典型栈** | FastAPI / 脚本；向量库；与 Java 服务 HTTP/MQ 协作 |
| **对我** | [个人 AI](/ai/) 提效、学习管线；[企业 AI](/ai/enterprise/) 方案可演示可交付 |
| **判断** | **本地几乎没有「纯 Python 后端岗」，但有「会不会把 AI 接到业务上」。** 与 Java 是上下层，不是二选一 |

入口：[Python 五篇](./python/) · [技能速成](./python/python-skill)

### C# — 工业 Windows 侧（按需）

| | |
|--|--|
| **洛阳场景** | 部分工厂 Windows 上位机、历史 WinForms/WPF、.NET 服务、与采集/工控软件对接 |
| **典型栈** | .NET / ASP.NET；桌面端；偶发与 PLC 工具链相邻 |
| **对我** | 遇到 Windows 现场栈时能读能改；不是主投简历语言 |
| **判断** | **本地有存量、招聘面窄。** 工业项目碰到再加深，不跟 Java 抢主线 |

入口：[C# 五篇](./csharp/)

### Go — 个人加分 / 本地弱需求

| | |
|--|--|
| **洛阳场景** | 高并发网关、边车、云原生组件——本地中小企业极少单独招 Go |
| **典型栈** | 标准库 + Gin 等；适合小而硬的服务 |
| **对我** | 远程/通用后端素养；写边缘小服务时的选项 |
| **判断** | **先懂概念与并发模型即可；本地交付不要为了用 Go 而用 Go。** |

入口：[Go 五篇](./go/)

---

## 一张图：怎么选

```
洛阳接单 / 面试进门  ──►  Java（主） + Vue/TS（全栈）
企业 AI 叠层落地    ──►  Python（胶水 + Agent）挂在现有系统上
工业 Windows 现场  ──►  碰到再上 C#
个人提效 / 远程素养 ──►  Python + TS；Go 作选修
```

**默认组合（洛阳）：** Java 业务中台 + Vue/TS 多端 + Python AI 能力层。  
**个人线：** 同一套 TS/Python，用来养工作流与作品，不另开第三套主栈。

---

## 每种语言同一套五篇

| 分类 | 解决的问题 |
|------|------------|
| **01 语言基础** | 语法、类型、集合、函数 |
| **02 核心能力** | 语言真正不同的地方 |
| **03 框架与生态** | 用什么框架干活 |
| **04 工程实践** | 项目怎么开发、测试、部署 |
| **05 常见问题** | 遇到问题快速查 |

---

## 目录

### Java 主线（侧栏置顶）

- **[Java 五篇速览](./java/)** · [01](./java/01-basics.md) · [02](./java/02-core.md) · [03](./java/03-frameworks.md) · [04](./java/04-engineering.md) · [05](./java/05-faq.md)
- 深度：[Java 基础总览](/java/base-overview) · [框架总览](/framework/overview)

### 其它四门

- **[Python](./python/)** · [01](./python/01-basics.md) · [02](./python/02-core.md) · [03](./python/03-frameworks.md) · [04](./python/04-engineering.md) · [05](./python/05-faq.md)
- **[TypeScript](./nodejs/)** · [01](./nodejs/01-basics.md) · [02](./nodejs/02-core.md) · [03](./nodejs/03-frameworks.md) · [04](./nodejs/04-engineering.md) · [05](./nodejs/05-faq.md)
- **[Go](./go/)** · [01](./go/01-basics.md) · [02](./go/02-core.md) · [03](./go/03-frameworks.md) · [04](./go/04-engineering.md) · [05](./go/05-faq.md)
- **[C#](./csharp/)** · [01](./csharp/01-basics.md) · [02](./csharp/02-core.md) · [03](./csharp/03-frameworks.md) · [04](./csharp/04-engineering.md) · [05](./csharp/05-faq.md)

### 后端问题（跨语言）

- [总览](./problems/) · [并发](./problems/concurrency.md) · [分布式](./problems/distributed.md) · [网络](./problems/network.md) · [性能](./problems/performance.md)
- 各模块：[数据库](/database/engineering-problems) · [Redis](/redis/engineering-problems) · [MQ](/mq/engineering-problems) · [安全](/tech-system/security/engineering-problems)

---

## 写作原则

1. 先写洛阳能不能用、对我值不值，再写语法细节  
2. 能挂真实项目就挂（钢瓶 MES、悟空 CRM、设备采集、AI 编排）  
3. 本地线与个人线共用同一套笔记，用场景区分，不拆两套站点  
4. 五篇骨架统一；Java 可另挂深度专题  
