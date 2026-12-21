# 学习笔记

个人技术笔记总览（原「技术体系」）。面向 **初级 / 中级开发**，按侧栏分类复习与查阅。偏中高级内容（分布式一致性、云原生、LLM 微调、数仓 / 大数据等）暂不下线，只在对应章节标为选修。找某篇优先用右上角 **搜索**。

## 🏗️ 核心技术栈

### 后端工程

按 **洛阳本地市场 × 个人** 两条线看语言取舍（不是教程）。入口：[后端工程总览](/tech-system/backend/)。

- **本地默认**：Java 业务中台 + Vue/TS 全栈；Python 做企业 AI 叠层  
- **个人线**：同一套 TS / Python 养提效与作品；Go / C# 按需  

**Java 主线**（侧栏置顶）：[五篇](/tech-system/backend/java/) · [基础](/java/base-overview) · [框架](/framework/overview) · [SpringBoot](/springboot/overview)

**其它四门五篇**： [Python](/tech-system/backend/python/) · [TS](/tech-system/backend/nodejs/) · [Go](/tech-system/backend/go/) · [C#](/tech-system/backend/csharp/)

**后端问题**：[并发 / 分布式 / 网络 / 性能](/tech-system/backend/problems/)

### 前端技术栈

- [Vue 技术栈](/tech-system/frontend/vue-stack) — Vue 3、组合式 API、Pinia
- [前端工程化](/tech-system/frontend/engineering) — Vite、TypeScript、测试

### 数据库与存储

> AI 时代：JOIN / 函数写法可代写；本站只留 **选型 · 原理 · 慢查 · 扩展**。

- [工程问题](/database/engineering-problems) — 慢查 / 事务 / 死锁（从后端问题迁入）
- [数据库体系与选型](/database/database-stack) — 关系型 / NoSQL / NewSQL 全景
- [关系型数据库](/database/relational) — MySQL、PostgreSQL 优化
- [NoSQL 数据库](/database/nosql) — MongoDB、Redis、Elasticsearch
- [时序数据库](/database/timeseries) — Influx / Timescale / TDengine；工业点位与监控
- [向量数据库](/database/vector) — pgvector / Qdrant / Milvus；RAG 与语义检索
- [缓存系统](/database/caching) — 缓存策略、集群与性能
- 深入专题：[索引](/database/mysql-index) · [事务与锁](/database/mysql-transaction-lock) · [SQL 优化](/database/sql-optimization) · [慢查询](/database/slow-query-scenario) · [分库分表](/database/sharding) · [主从](/database/master-slave-arch)
- 中间件：[Redis](/redis/) · [Redis 工程问题](/redis/engineering-problems) · [MQ](/mq/overview) · [MQ 工程问题](/mq/engineering-problems)

> 数仓 / 大数据、分布式存储等偏中高级内容，暂时下线。

## 🔌 系统集成与通信

面向 **多语言服务对接** 与 **设备通信** 场景。

- [跨语言调用：方式选型](/tech-system/integration/cross-language-interop) — HTTP / gRPC / MQ / FFI / 子进程怎么选
- [HTTP：Node.js ↔ Python](/tech-system/integration/http-node-python) — REST/JSON、网关与算法服务拆分
- [Modbus TCP：Node.js ↔ PLC](/tech-system/integration/modbus-tcp-node-plc)
- [Modbus TCP：Python ↔ PLC](/tech-system/integration/modbus-tcp-python-plc)
- [S7：Node.js ↔ PLC](/tech-system/integration/s7-comm-node-plc)
- [S7：Python ↔ PLC](/tech-system/integration/s7-comm-python-plc)

## 🏭 工业数字化

完整方法论 + 真实项目，见 [工业数字化实验室](/tech-system/industrial-digitalization/)：

- [00 架构总览](/tech-system/industrial-digitalization/00-architecture-overview)
- [01 设备接入](/tech-system/industrial-digitalization/01-device-access)
- [02 数据平台](/tech-system/industrial-digitalization/02-data-platform)
- [03 实时系统](/tech-system/industrial-digitalization/03-realtime-system)
- [04 SCADA 可视化](/tech-system/industrial-digitalization/04-scada-visualization)
- [05 业务抽象](/tech-system/industrial-digitalization/05-business-abstract)
- [06 MES Lite](/tech-system/industrial-digitalization/06-mes-lite)
- [07 完整系统](/tech-system/industrial-digitalization/07-full-system)

配套：

- PLC 与采集：[常见品牌](/tech-system/plc/common-brands) · [S7 与 Python 采集](/tech-system/plc/s7-python-data-collection) · [S7 速查](/tech-system/plc/s7-quick-reference)
- 判断记录：[判断索引](/tech-system/industrial-digitalization/decisions/)（为何不用 MQTT、为何不做微服务…）
- 动手实验：[实验室索引](/tech-system/industrial-digitalization/labs/) · [Lab 001 设备采集最小闭环](/tech-system/industrial-digitalization/labs/lab-001)
- 项目推演：[Mini MES](/tech-system/industrial-digitalization/mini-mes/) · [架构演进](/tech-system/industrial-digitalization/mini-mes/architecture)

## 🚀 DevOps 与运维

体系向：

- [Docker 实战](/tech-system/devops/docker) — 镜像构建、多阶段构建、容器编排
- [Kubernetes 与 K3s](/tech-system/devops/k8s-k3s) — 编排模型、K3s 入门、与 Compose 边界
- [Docker Desktop（Windows）](/tech-system/devops/docker-desktop-windows) — 开机自启、容器自启、Compose
- [CI/CD 流水线](/tech-system/devops/ci-cd-pipeline)
- [监控与告警](/tech-system/devops/monitoring)
- [监控与可观测性](/tech-system/devops/monitoring-observability) — Prometheus、Grafana、日志、链路追踪

实践向：

- [Docker 容器化部署](/apps/ops/docker-deploy)
- [CI/CD 流水线搭建](/apps/ops/ci-cd)
- [NAS 自托管服务](/apps/ops/nas-selfhost)
- [Nginx 反向代理与 HTTPS](/apps/ops/nginx-ops)
- [服务监控与告警](/apps/ops/monitor-alert)

> 云原生 / Service Mesh / IaC 等偏中高级内容，暂时下线。

## 🔐 安全

- [安全体系](/tech-system/security/security-stack)
- [Web 安全](/tech-system/security/web-security)

## 🧪 工程实践

- [代码质量](/tech-system/practices/code-quality)
- [开发实践](/tech-system/practices/development-practices)

💡 每个技术领域会持续更新，涵盖新版本特性、最佳实践和行业趋势。
