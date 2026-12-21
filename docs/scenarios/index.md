# 解决方案 · 洛阳本地常见问题

> 面向**洛阳本地中小企业**常碰到的业务问题，按行业场景分类。  
> 少写「怎么写代码」，多写「业务卡在哪、为什么难、先从哪下手」。  
> 技术实现细节收在侧栏「技术附录」，或链到学习笔记。

## 分类地图

| 分类 | 本地常见现象 | 先看什么 |
|------|--------------|----------|
| **生产制造** | 工单靠口头、报工乱、返工说不清、质量追不到批次 | [MES 问题清单](/scenarios/enterprise-digital/mes) |
| **仓储物流** | 账上有货现场没有、批次混放、效期靠人记、拣货乱 | [WMS](/scenarios/enterprise-digital/wms) · [批次效期](/scenarios/batch-fefo) · [库位](/scenarios/location-allocation) |
| **设备运维** | 设备一停全线等、故障靠老师傅、数据采不上或采了没用 | [IIoT 问题清单](/scenarios/enterprise-digital/iiot) |
| **进销存与经营** | 销售/采购/库存口径打架、成本算不清、经营会靠 Excel | [ERP 问题清单](/scenarios/enterprise-digital/erp) |
| **数字化从哪下手** | 想上系统但分不清 ERP/MES/WMS/采集各自管什么 | [四大系统边界](/scenarios/enterprise-digital/) |
| **AI 怎么用在业务上** | 想上 AI 但不知道先提效、智能化还是创新 | [AI 赋能 · 总览](/ai/) |

## 1. 生产制造

车间里最常听到的不是「架构」，而是：工单派不下去、报了工对不上料、不良品说不清从哪来。

| 入口 | 业务上解决什么 |
|------|----------------|
| [MES 核心问题清单](/scenarios/enterprise-digital/mes) | 工单状态、报工倒冲、在制品、质量追溯 |

## 2. 仓储物流

仓库侧的核心是「账实一致」和「先发哪批货」——洛阳不少工厂仓还是人盯货。

| 入口 | 业务上解决什么 |
|------|----------------|
| [WMS 核心问题清单](/scenarios/enterprise-digital/wms) | 库存准不准、作业快不快、弱网怎么干 |
| [批次效期与 FIFO / FEFO](/scenarios/batch-fefo) | 多批次先发哪批、效期怎么控、怎么追溯 |
| [库位分配与上架](/scenarios/location-allocation) | 货放哪、怎么避免乱放与爆仓 |
| [库存并发与防超卖](/scenarios/inventory-deduction) | 多端同时扣库存时账怎么守住（偏实现，可后看） |

## 3. 设备运维

设备一停，生产和交期一起停。本地常见是「采不采得上」和「采上来谁看」。

| 入口 | 业务上解决什么 |
|------|----------------|
| [IIoT 核心问题清单](/scenarios/enterprise-digital/iiot) | 协议杂、断线丢数、告警风暴、数据写爆 |

## 4. 进销存与经营

老板要的是「这个月到底赚没赚、货够不够」——数在系统里，洞察还在 Excel 里。

| 入口 | 业务上解决什么 |
|------|----------------|
| [ERP 核心问题清单](/scenarios/enterprise-digital/erp) | 计划、BOM、成本、账实 |
| [企业经营数据智能化](/ai/enterprise/01-intelligence/business-data) | 指标问答、经营说明（AI 线） |

## 5. 数字化从哪下手

没分清边界就买软件，是本地最常见的坑之一。

| 入口 | 业务上解决什么 |
|------|----------------|
| [四大系统边界与问题全景](/scenarios/enterprise-digital/) | ERP / WMS / MES / IIoT 各管什么、一条链路怎么串 |

## 6. AI 怎么用在业务上

不单独堆技术名词，按业务目标选方向（洛阳企业线）。

| 方向 | 业务目标 | 入口 |
|------|----------|------|
| 提效 | 原来的事更快、更省 | [AI 企业 — 提效](/ai/enterprise/02-efficiency/document-automation) |
| 智能化 | 更好理解信息、辅助决策 | [AI 企业 — 智能化](/ai/enterprise/01-intelligence/knowledge) |
| 创新 | 新产品、新服务、新收入 | [AI 企业 — 创新](/ai/enterprise/03-innovation/new-products) |
| 总论 | 三大方向怎么选、怎么试点 | [AI 赋能 · 总览](/ai/) |

## 技术附录（可选）

偏架构与接口实现，面试或开发时再看；**不是洛阳业务选型的主路径**。

| 文章 | 偏什么 |
|------|--------|
| [Web 系统架构设计](/scenarios/web-system-design) | 管理系统怎么分层交付 |
| [秒杀系统架构](/scenarios/seckill) | 高并发抢购（通用题） |
| [多租户与数据隔离](/scenarios/multi-tenant) | 一套系统多客户 |
| [SSO / OAuth2](/scenarios/sso) | 多系统登录 |
| [对外 API](/scenarios/open-api) | 第三方对接 |
| [接口幂等](/scenarios/api-idempotent) | 重复提交 |
| [大文件分片上传](/scenarios/large-file) | 大附件上传 |
