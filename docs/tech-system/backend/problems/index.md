# 后端问题总览

这里只留 **跨语言、不绑某一中间件** 的工程问题。  
数据库 / Redis / MQ / 安全 已归入各自模块。

| 主题 | 核心问题 |
|------|----------|
| [并发](./concurrency.md) | 线程/协程用砸了怎么办？资源怎么封顶？ |
| [分布式](./distributed.md) | 要不要拆？一致性怎么做够用？ |
| [网络](./network.md) | 超时、重试、幂等 |
| [性能](./performance.md) | 先量再猜；瓶颈常在 IO/SQL |

**各模块工程问题：**

- [数据库 · 工程问题](/database/engineering-problems)
- [Redis · 工程问题](/redis/engineering-problems)
- [MQ · 工程问题](/mq/engineering-problems)
- [安全 · 工程问题](/tech-system/security/engineering-problems)

**原则：** 先有边界与可观测，再谈中间件名词。
