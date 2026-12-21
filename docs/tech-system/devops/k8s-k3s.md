# Kubernetes 与 K3s

容器编排解决的是：多副本怎么跑、怎么发布、怎么挂配置与存储、挂了怎么自愈。Docker 管「一个容器怎么建」；K8s / K3s 管「一堆容器怎么在集群里活着」。

## K8s 还是 K3s

| | Kubernetes（完整发行版） | K3s |
|--|---------------------------|-----|
| 定位 | 标准控制面，生态最全 | 轻量发行版，单二进制 |
| 资源 | 控制面吃内存更明显 | 适合小集群 / 边缘 / 实验室 |
| 适用 | 公司已有 K8s、云托管 ACK/EKS | 洛阳中小、NAS 旁试验、边缘工控机旁网关 |
| 学习 | 概念与 API 与 K3s 同源 | 先学 K3s 再迁托管 K8s 成本低 |

个人与中小落地：**先 K3s 把 Deployment / Service / Ingress / PVC 跑通**，再按需上托管 K8s。

## 必须建立的模型

1. **Pod**：最小调度单位；一般一个主容器。  
2. **Deployment**：声明副本与滚动更新。  
3. **Service**：稳定虚拟 IP / DNS，背后 Pod 可变。  
4. **Ingress**：HTTP 入口（域名、TLS、路径）。  
5. **ConfigMap / Secret**：配置与密钥外置。  
6. **PVC / StorageClass**：持久卷；有状态要先想清存储。

命令会忘，模型不能乱：声明式 YAML → `apply` → 控制器调和到期望状态。

## 和 Docker Compose 怎么选

| 场景 | 建议 |
|------|------|
| 本机单机依赖（MySQL、Redis） | Compose 足够 |
| 要多节点、自愈、滚动发布 | K3s / K8s |
| 演示 / 作品集小服务 | Compose 或单节点 K3s |

不要为了「简历有 K8s」把单机玩具强行上集群。

## 最小练习路径

1. 单节点 K3s 装起来，`kubectl get nodes` 正常。  
2. 部署一个无状态 Web（Deployment + Service）。  
3. 加 Ingress 或 NodePort，外网能访问。  
4. 改镜像 tag 做一次滚动更新，观察 Pod 替换。  
5. 给应用加 PVC（若需要落盘），理解绑定与回收。

## 生产前清单（中小）

- 镜像来自私有仓库，标签不可变（别长期 `:latest`）。  
- 资源 `requests/limits` 写上，避免一台机器被打满。  
- 探活：`liveness` / `readiness` 分开想。  
- 密钥进 Secret 或外置保险柜，不进 Git。  
- 备份：etcd（K3s 含 sqlite/etcd 选型要清楚）与 PVC 数据。  
- 可观测：日志与指标出口（可接 [监控与可观测](/tech-system/devops/monitoring-observability)）。

## 和本站其它内容的边界

| 需求 | 去哪 |
|------|------|
| 镜像与 Dockerfile | [Docker 容器化](/tech-system/devops/docker) |
| 流水线构建部署 | [CI/CD](/tech-system/devops/ci-cd-pipeline) · [实践](/apps/ops/ci-cd) |
| 单机反向代理 | [Nginx](/apps/ops/nginx-ops) |
| Windows 本机 Docker | [Docker Desktop](/tech-system/devops/docker-desktop-windows) |
