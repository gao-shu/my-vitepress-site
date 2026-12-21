import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config

/* ─────────────────────────────────────────────────────────────
 * 栏目侧栏（2026-10-31 重建）
 * 原状况：/guide/ /resume/ /career/ /knowledge/ /life/ /growth/
 *         /devtools/ /resources/ /english-speaking/ 共 11 个路径
 *         全部挂 moreSidebar()（只有 9 条一级链接），
 *         导致 230 篇文章无法从导航到达。
 * 现按栏目各自成栏，栏目内文章全部可达。
 * ───────────────────────────────────────────────────────────── */

/** @deprecated /guide/ 已并入 /about/，侧栏共用 aboutSidebar5 */
function guideSidebar() {
  return aboutSidebar5()
}

function industrialSidebar() {
  return [
    {
      text: '总览',
      collapsed: true,
      items: [
        { text: '工业数字化实验室', link: '/tech-system/industrial-digitalization/' }
      ]
    },
    {
      text: 'Mini MES',
      collapsed: true,
      items: [
        { text: '项目目标', link: '/tech-system/industrial-digitalization/mini-mes/' },
        { text: '架构演进', link: '/tech-system/industrial-digitalization/mini-mes/architecture' }
      ]
    },
    {
      text: '判断记录',
      collapsed: true,
      items: [
        { text: '判断索引', link: '/tech-system/industrial-digitalization/decisions/' },
        { text: 'V0 为何 Gateway → HTTP', link: '/tech-system/industrial-digitalization/decisions/01-v0-gateway-http' },
        { text: '为何暂不用 MQTT / EMQX', link: '/tech-system/industrial-digitalization/decisions/02-no-mqtt-yet' },
        { text: 'Redis 与 MySQL 怎么分', link: '/tech-system/industrial-digitalization/decisions/03-redis-vs-mysql' },
        { text: '为何第一版不做微服务', link: '/tech-system/industrial-digitalization/decisions/05-no-microservice' }
      ]
    },
    {
      text: '实验室',
      collapsed: true,
      items: [
        { text: '实验室索引', link: '/tech-system/industrial-digitalization/labs/' },
        { text: 'Lab 001 · 设备采集最小闭环', link: '/tech-system/industrial-digitalization/labs/lab-001' }
      ]
    },
    {
      text: '速查',
      collapsed: true,
      items: [
        { text: '常见 PLC 品牌与选型', link: '/tech-system/plc/common-brands' },
        { text: '西门子 S7 与 Python 采集', link: '/tech-system/plc/s7-python-data-collection' },
        { text: 'S7 速查手册', link: '/tech-system/plc/s7-quick-reference' },
        { text: 'Modbus TCP：Node.js ↔ PLC', link: '/tech-system/integration/modbus-tcp-node-plc' },
        { text: 'Modbus TCP：Python ↔ PLC', link: '/tech-system/integration/modbus-tcp-python-plc' },
        { text: 'Siemens S7：Node.js ↔ PLC', link: '/tech-system/integration/s7-comm-node-plc' },
        { text: 'Siemens S7：Python ↔ PLC', link: '/tech-system/integration/s7-comm-python-plc' },
        { text: '跨语言调用（选型）', link: '/tech-system/integration/cross-language-interop' },
        { text: 'HTTP：Node.js ↔ Python', link: '/tech-system/integration/http-node-python' },
        { text: '物联网项目笔记', link: '/tech-system/backend/iot-project' }
      ]
    },
    {
      text: '底稿（不维护）',
      collapsed: true,
      items: [
        { text: '00-整体架构概览', link: '/tech-system/industrial-digitalization/00-architecture-overview' },
        { text: '01-设备接入与数据采集', link: '/tech-system/industrial-digitalization/01-device-access' },
        { text: '02-数据平台设计', link: '/tech-system/industrial-digitalization/02-data-platform' },
        { text: '03-实时系统设计', link: '/tech-system/industrial-digitalization/03-realtime-system' },
        { text: '04-工业可视化（SCADA）', link: '/tech-system/industrial-digitalization/04-scada-visualization' },
        { text: '05-业务抽象设计', link: '/tech-system/industrial-digitalization/05-business-abstract' },
        { text: '06-轻量MES能力实现', link: '/tech-system/industrial-digitalization/06-mes-lite' },
        { text: '07-完整系统设计与实现', link: '/tech-system/industrial-digitalization/07-full-system' }
      ]
    }
  ]
}

/** @deprecated 未挂载；学习笔记总览见 techSidebar5 */
function techSystemOverviewSidebar() {
  return [
    {
      text: '学习笔记',
      collapsed: true,
      items: [{ text: '总览', link: '/tech-system/' }]
    }
  ]
}

function languageFiveArticles(base: string, label: string, extraItems: { text: string; link: string }[] = []) {
  return {
    text: label,
    collapsed: true,
    items: [
      { text: `${label} 总览`, link: `${base}/` },
      { text: '01 语言基础', link: `${base}/01-basics` },
      { text: '02 核心能力', link: `${base}/02-core` },
      { text: '03 框架与生态', link: `${base}/03-frameworks` },
      { text: '04 工程实践', link: `${base}/04-engineering` },
      { text: '05 常见问题', link: `${base}/05-faq` },
      ...extraItems
    ]
  }
}

function techSystemBackendSidebar() {
  return [
    {
      text: '后端总览',
      collapsed: true,
      items: [
        { text: '后端工程总览', link: '/tech-system/backend/' }
      ]
    },
    languageFiveArticles('/tech-system/backend/python', 'Python', [
      { text: 'Python 技能速成', link: '/tech-system/backend/python/python-skill' }
    ]),
    languageFiveArticles('/tech-system/backend/nodejs', 'TypeScript'),
    languageFiveArticles('/tech-system/backend/go', 'Go'),
    languageFiveArticles('/tech-system/backend/csharp', 'C#'),
    {
      text: '后端问题',
      collapsed: true,
      items: [
        { text: '问题总览', link: '/tech-system/backend/problems/' },
        { text: '并发', link: '/tech-system/backend/problems/concurrency' },
        { text: '分布式', link: '/tech-system/backend/problems/distributed' },
        { text: '网络', link: '/tech-system/backend/problems/network' },
        { text: '性能', link: '/tech-system/backend/problems/performance' }
      ]
    }
  ]
}

function techSystemFrontendSidebar() {
  return [
    {
      text: 'Vue 技术栈',
      collapsed: true,
      items: [{ text: 'Vue 技术栈', link: '/tech-system/frontend/vue-stack' }]
    },
    {
      text: '工程化',
      collapsed: true,
      items: [{ text: '工程化', link: '/tech-system/frontend/engineering' }]
    }
  ]
}

function techSystemDatabaseSidebar() {
  return [
    {
      text: '总览与工程问题',
      collapsed: true,
      items: [
        { text: '面试总览', link: '/database/overview' },
        { text: '工程问题', link: '/database/engineering-problems' }
      ]
    },
    {
      text: '数据库体系与选型',
      collapsed: true,
      items: [{ text: '数据库体系与选型', link: '/database/database-stack' }]
    },
    {
      text: '关系型数据库',
      collapsed: true,
      items: [{ text: '关系型数据库', link: '/database/relational' }]
    },
    {
      text: 'NoSQL',
      collapsed: true,
      items: [{ text: 'NoSQL', link: '/database/nosql' }]
    },
    {
      text: '时序与向量',
      collapsed: true,
      items: [
        { text: '时序数据库', link: '/database/timeseries' },
        { text: '向量数据库', link: '/database/vector' }
      ]
    },
    {
      text: '缓存体系',
      collapsed: true,
      items: [{ text: '缓存体系', link: '/database/caching' }]
    }
  ]
}

function techSystemIntegrationSidebar() {
  return [
    {
      text: '跨语言调用（选型）',
      collapsed: true,
      items: [{ text: '跨语言调用（选型）', link: '/tech-system/integration/cross-language-interop' }]
    },
    {
      text: 'HTTP：Node.js ↔ Python',
      collapsed: true,
      items: [{ text: 'HTTP：Node.js ↔ Python', link: '/tech-system/integration/http-node-python' }]
    }
  ]
}

function techSystemDevopsSidebar() {
  return [
    {
      text: 'CI/CD 流水线',
      collapsed: true,
      items: [{ text: 'CI/CD 流水线', link: '/tech-system/devops/ci-cd-pipeline' }]
    },
    {
      text: 'Kubernetes 与 K3s',
      collapsed: true,
      items: [{ text: 'Kubernetes 与 K3s', link: '/tech-system/devops/k8s-k3s' }]
    },
    {
      text: '监控与可观测',
      collapsed: true,
      items: [{ text: '监控与可观测', link: '/tech-system/devops/monitoring-observability' }]
    },
    {
      text: '监控',
      collapsed: true,
      items: [{ text: '监控', link: '/tech-system/devops/monitoring' }]
    },
    {
      text: 'Windows Docker Desktop',
      collapsed: true,
      items: [{ text: 'Windows Docker Desktop', link: '/tech-system/devops/docker-desktop-windows' }]
    }
  ]
}

/**
 * @deprecated 死代码，勿再编辑：本数组与 appsSidebar() 无任何挂载（生效的是 MATRIX_GROUPS + matrixSidebar()）。
 * 2026-10-23 审计发现：ModelDesk 侧栏入口曾误加入本数组导致项目页长期不在生效侧栏（W1 问题）。
 * 2026-10-26 起 /apps/ 与 /instances/ 侧栏统一为「分类 → 项目」两级，实践文章不再进侧栏，
 * 新项目请加到 MATRIX_GROUPS，新文章请写进对应 /apps/xx/ 分类总览页的表格。
 */
const APP_CATEGORIES = [
  { key: 'ai', title: 'AI 应用', link: '/apps/ai/', items: [
    ['ModelDesk · 本机多模态 AI 配测台', '/apps/ai/modeldesk'],
    ['知识库问答（RAG）搭建实践', '/apps/ai/rag-knowledge-base'],
    ['智能体工作流设计与落地', '/apps/ai/agent-workflow'],
    ['多模型 API 接入与选型', '/apps/ai/multi-model-api'],
    ['Prompt 编排与生成流程自动化', '/apps/ai/prompt-pipeline'],
    ['AI 编程助手在项目中的落地', '/apps/ai/ai-code-assistant']
  ] },
  { key: 'office', title: '办公自动化', link: '/apps/office/', items: [
    ['飞书机器人开发实践', '/apps/office/feishu-bot'],
    ['审批与待办自动化', '/apps/office/approval-automation'],
    ['企微/钉钉消息推送与 Webhook', '/apps/office/im-webhook'],
    ['日报周报自动生成', '/apps/office/report-auto-generation'],
    ['日程与会议自动化', '/apps/office/schedule-sync']
  ] },
  { key: 'business', title: '业务应用', link: '/apps/business/', items: [
    ['管理后台设计与开发', '/apps/business/admin-system'],
    ['CRM 定制改造实践', '/apps/business/crm-custom'],
    ['ERP 流程与单据设计', '/apps/business/erp-workflow'],
    ['微信小程序开发实践', '/apps/business/mini-program'],
    ['多租户 SaaS 架构', '/apps/business/saas-multi-tenant']
  ] },
  { key: 'terminal', title: '终端应用', link: '/apps/terminal/', items: [
    ['PDA 移动端应用开发', '/apps/terminal/pda-app'],
    ['Electron 桌面客户端实践', '/apps/terminal/electron-desktop'],
    ['C# 上位机界面开发', '/apps/terminal/csharp-hmi'],
    ['Web 与 PDA 数据协同', '/apps/terminal/web-pda-sync'],
    ['离线优先的终端应用设计', '/apps/terminal/offline-first']
  ] },
  { key: 'integration', title: '系统集成', link: '/apps/integration/', items: [
    ['对外 API 设计与开放平台', '/apps/integration/open-api'],
    ['Webhook 接入与可靠投递', '/apps/integration/webhook-design'],
    ['系统间数据同步方案', '/apps/integration/data-sync'],
    ['单点登录与授权打通', '/apps/integration/sso-oauth'],
    ['老系统集成改造', '/apps/integration/legacy-integration']
  ] },
  { key: 'industrial', title: '工业与物联网', link: '/apps/industrial/', items: [
    ['轻量 MES 落地实践', '/apps/industrial/mes-lite'],
    ['PLC 数据采集方案', '/apps/industrial/plc-collect'],
    ['设备监控与告警', '/apps/industrial/device-monitor'],
    ['Modbus/S7 等协议对接实践', '/apps/industrial/protocol-bridge'],
    ['物联网数据平台搭建', '/apps/industrial/iot-platform'],
    ['大型制造企业架构设计（云边端 + MES/WMS/IIoT）', '/apps/industrial/enterprise-architecture']
  ] },
  { key: 'ops', title: '部署与运维', link: '/apps/ops/', items: [
    ['Docker 容器化部署实践', '/apps/ops/docker-deploy'],
    ['CI/CD 流水线搭建', '/apps/ops/ci-cd'],
    ['NAS 自托管服务', '/apps/ops/nas-selfhost'],
    ['Nginx 反向代理与 HTTPS', '/apps/ops/nginx-ops'],
    ['服务监控与告警', '/apps/ops/monitor-alert']
  ] }
]

function appsSidebar(category?: string) {
  const groups = APP_CATEGORIES.filter(c => !category || c.key === category)
  return [
    {
      text: '功能开发',
      collapsed: true,
      items: [{ text: '模块总览', link: '/apps/' }]
    },
    ...groups.map(c => ({
      text: c.title,
      collapsed: true,
      items: [
        { text: '分类总览', link: c.link },
        ...c.items.map(([text, link]) => ({ text, link }))
      ]
    }))
  ]
}

/* ================= 第 1 天改造：五栏目导航与侧栏 ================= */

/** 功能开发：5 个业务分类（ops 归入技术体系「部署与运维」，文件路径不变） */
/* ================= 应用矩阵：五类 · 项目矩阵侧栏 ================= */

/** 五类矩阵：项目实例 +（应用侧）技术实践文章。 */
const MATRIX_GROUPS = [
  {
    title: '01 AI 智能应用',
    appsOverview: '/apps/ai/',
    instancesOverview: '/instances/ai/',
    practiceKey: 'ai',
    projects: [
      { name: '通用 AI 应用脚手架', link: '/instances/ai/scaffold' },
      { name: 'AI 智能助手', link: '/instances/ai/assistant' },
      { name: 'AI 知识库系统', link: '/instances/ai/kb' },
      { name: 'AI 工作流与智能体平台', link: '/instances/ai/agent-platform' },
      { name: 'Python AI 应用套件', link: '/instances/ai/suite-py' }
    ]
  },
  {
    title: '02 工业数字化应用',
    appsOverview: '/apps/industrial/',
    instancesOverview: '/instances/industrial/',
    practiceKey: 'industrial',
    projects: [
      { name: 'MES 生产执行管理系统', link: '/instances/industrial/mes' },
      { name: 'IIoT 工业物联网监控系统', link: '/instances/industrial/iiot' },
      { name: 'WMS 仓储管理系统', link: '/instances/industrial/wms' },
      { name: '大型制造企业架构设计（云边端 + MES/WMS/IIoT）', link: '/apps/industrial/enterprise-architecture' }
    ]
  },
  {
    title: '03 企业业务应用',
    appsOverview: '/apps/business/',
    instancesOverview: '/instances/business/',
    practiceKey: 'business',
    extraPracticeKeys: ['integration'],
    projects: [
      { name: 'CRM 客户关系管理系统', link: '/instances/business/crm' },
      { name: 'ERP 企业资源管理系统', link: '/instances/business/erp' },
      { name: 'PMS 项目管理系统', link: '/instances/business/pms' },
      { name: 'OA 办公自动化系统', link: '/instances/office/oa' },
      { name: 'BPM 业务流程管理系统', link: '/instances/office/bpm' },
      { name: 'HRM 人力资源管理系统', link: '/instances/office/hrm' }
    ]
  },
  {
    title: '04 效率与自动化工具',
    appsOverview: '/apps/office/',
    instancesOverview: '/instances/tools/',
    practiceKey: 'office',
    projects: [
      { name: '个人任务与时间管理系统', link: '/instances/tools/task-time' },
      { name: '个人知识库与笔记系统', link: '/instances/tools/notes' },
      { name: '开发者工具箱', link: '/instances/tools/devtools' }
    ]
  },
  {
    title: '05 多端应用与现场交付',
    appsOverview: '/apps/terminal/',
    instancesOverview: '/apps/terminal/',
    practiceKey: 'terminal',
    projects: []
  }
]

/** OpenBiz：不进产品实例主侧栏；仅在 /apps/openbiz/ 内自用，直链可达 */
const OPENBIZ_SIDEBAR_ITEMS = [
  { text: '总览', link: '/apps/openbiz/' },
  { text: '脚手架', link: '/apps/openbiz/scaffold' },
  { text: '工单系统', link: '/apps/openbiz/workorder' },
  { text: 'CRM', link: '/apps/openbiz/crm' },
  { text: 'ERP', link: '/apps/openbiz/erp' },
  { text: 'PMS', link: '/apps/openbiz/pms' },
  { text: 'OA', link: '/apps/openbiz/oa' },
  { text: 'BPM', link: '/apps/openbiz/bpm' },
  { text: 'MES', link: '/apps/openbiz/mes' },
  { text: 'IIoT', link: '/apps/openbiz/iiot' }
]

function openbizSidebar() {
  return [
    {
      text: 'OpenBiz',
      collapsed: false,
      items: OPENBIZ_SIDEBAR_ITEMS
    }
  ]
}

/** AI 内容创作：提到产品实例侧栏一级，默认展开 */
const AI_CREATION_GROUP = {
  text: 'AI 内容创作',
  collapsed: true,
  items: [
    { text: '创作表达总览', link: '/instances/ai-creation/' },
    { text: 'ModelDesk 架构与本地网关', link: '/instances/ai-creation/modeldesk-architecture' },
    { text: '用 AI 辅助写技术文章', link: '/instances/ai-creation/ai-writing' },
    { text: '一稿多发与内容复用', link: '/instances/ai-creation/article-repurpose' },
    { text: 'AI 生图实践', link: '/instances/ai-creation/ai-image' },
    { text: 'AI 生视频实践', link: '/instances/ai-creation/ai-video' },
    { text: '平台选择与个人定位', link: '/instances/ai-creation/platform-positioning' },
    { text: '持续更新与涨粉节奏', link: '/instances/ai-creation/growth-consistency' },
    { text: '内容资产管理', link: '/instances/ai-creation/asset-management' },
    { text: '内容生产流水线搭建', link: '/instances/ai-creation/content-pipeline' }
  ]
}

function practiceItemsForKeys(keys: string[]) {
  return keys.flatMap((key) => {
    const cat = APP_CATEGORIES.find((c) => c.key === key)
    return cat ? cat.items.map(([text, link]) => ({ text, link })) : []
  })
}

/** kind=apps：应用实践总览；kind=instances：产品实例总览。顶部只留各自一个入口。 */
function matrixSidebar(kind: 'apps' | 'instances' = 'apps') {
  const isApps = kind === 'apps'
  return [
    {
      text: isApps ? '应用实践' : '产品实例',
      collapsed: true,
      items: [
        {
          text: isApps ? '总览' : '总览',
          link: isApps ? '/apps/' : '/instances/'
        }
      ]
    },
    ...(isApps ? [] : [AI_CREATION_GROUP]),
    ...MATRIX_GROUPS.map((g) => {
      const practiceKeys = [
        g.practiceKey,
        ...((g as { extraPracticeKeys?: string[] }).extraPracticeKeys ?? [])
      ].filter(Boolean) as string[]
      const practice = isApps ? practiceItemsForKeys(practiceKeys) : []
      return {
        text: g.title,
        collapsed: true,
        items: [
          {
            text: isApps ? '分类总览' : '模块总览',
            link: isApps ? g.appsOverview : g.instancesOverview
          },
          ...(g.projects.length
            ? g.projects.map((p) => ({ text: p.name, link: p.link }))
            : [{ text: '暂无实例', link: g.appsOverview }]),
          ...(practice.length
            ? [
                {
                  text: '技术实践',
                  collapsed: true,
                  items: practice
                }
              ]
            : [])
        ]
      }
    })
  ]
}


/**
 * 解决方案：洛阳本地业务问题导向（少技术、多业务）。
 * 技术向文章收入「技术附录」，不占主视线。
 */
function scenarioSidebar() {
  return [
    {
      text: '解决方案',
      collapsed: false,
      items: [{ text: '方案总览（洛阳本地）', link: '/scenarios/' }]
    },
    {
      text: '生产制造',
      collapsed: true,
      items: [
        { text: 'MES 问题清单', link: '/scenarios/enterprise-digital/mes' }
      ]
    },
    {
      text: '仓储物流',
      collapsed: true,
      items: [
        { text: 'WMS 问题清单', link: '/scenarios/enterprise-digital/wms' },
        { text: '批次效期与追溯', link: '/scenarios/batch-fefo' },
        { text: '库位分配与上架', link: '/scenarios/location-allocation' },
        { text: '库存扣减与防超卖', link: '/scenarios/inventory-deduction' }
      ]
    },
    {
      text: '设备运维',
      collapsed: true,
      items: [
        { text: 'IIoT 问题清单', link: '/scenarios/enterprise-digital/iiot' }
      ]
    },
    {
      text: '进销存与经营',
      collapsed: true,
      items: [
        { text: 'ERP 问题清单', link: '/scenarios/enterprise-digital/erp' },
        { text: '经营数据智能化（AI）', link: '/ai/enterprise/01-intelligence/business-data' }
      ]
    },
    {
      text: '数字化从哪下手',
      collapsed: true,
      items: [
        { text: '四大系统边界全景', link: '/scenarios/enterprise-digital/' }
      ]
    },
    {
      text: 'AI 怎么用在业务上',
      collapsed: true,
      items: [
        { text: 'AI 赋能 · 总览（含企业全景）', link: '/ai/' },
        { text: '提效（文档自动化起）', link: '/ai/enterprise/02-efficiency/document-automation' },
        { text: '智能化（知识起）', link: '/ai/enterprise/01-intelligence/knowledge' },
        { text: '创新（新产品起）', link: '/ai/enterprise/03-innovation/new-products' }
      ]
    },
    {
      text: '技术附录',
      collapsed: true,
      items: [
        { text: 'Web 系统架构设计', link: '/scenarios/web-system-design' },
        { text: '秒杀系统架构', link: '/scenarios/seckill' },
        { text: '多租户与数据隔离', link: '/scenarios/multi-tenant' },
        { text: 'SSO 与 OAuth2', link: '/scenarios/sso' },
        { text: '对外 API 设计', link: '/scenarios/open-api' },
        { text: '接口幂等', link: '/scenarios/api-idempotent' },
        { text: '大文件分片上传', link: '/scenarios/large-file' }
      ]
    }
  ]
}


/** 学习笔记（技术体系）完整分类侧栏 */
function techSidebar5() {
  return [
    {
      text: '学习笔记',
      collapsed: true,
      items: [
        { text: '总览', link: '/tech-system/' }
      ]
    },
    {
      text: '后端工程',
      collapsed: true,
      items: [
        { text: '后端工程总览', link: '/tech-system/backend/' },
        {
          text: 'Java',
          collapsed: true,
          items: [
            { text: '五篇速览', link: '/tech-system/backend/java/' },
            { text: '01 语言基础', link: '/tech-system/backend/java/01-basics' },
            { text: '02 核心能力', link: '/tech-system/backend/java/02-core' },
            { text: '03 框架与生态', link: '/tech-system/backend/java/03-frameworks' },
            { text: '04 工程实践', link: '/tech-system/backend/java/04-engineering' },
            { text: '05 常见问题', link: '/tech-system/backend/java/05-faq' },
            { text: 'Java 基础总览', link: '/java/base-overview' },
            { text: '面向对象编程', link: '/java/oop' },
            { text: '集合框架', link: '/java/collections' },
            { text: '多线程基础与线程池', link: '/java/thread-basics' },
            { text: '并发编程核心机制', link: '/java/concurrency-core' },
            { text: 'JVM 内存模型', link: '/java/jvm' },
            { text: 'Java 8 新特性', link: '/java/java8-features' },
            { text: '异常处理与 IO 流', link: '/java/exception-io' },
            { text: '反射与注解机制', link: '/java/reflection-annotation' },
            { text: '场景实战：并发调优', link: '/java/concurrency-scenario' },
            { text: '框架总览', link: '/framework/overview' },
            { text: 'Spring 核心', link: '/framework/spring-core' },
            { text: 'Spring MVC', link: '/framework/spring-mvc' },
            { text: 'Bean 生命周期与循环依赖', link: '/framework/bean-lifecycle' },
            { text: '事务传播机制', link: '/framework/transaction-propagation' },
            { text: '事务失效分析', link: '/framework/transaction-scenario' },
            { text: 'Spring 多线程与高并发', link: '/framework/concurrency-spring' },
            { text: '本地缓存 Caffeine/Guava', link: '/framework/local-cache' },
            { text: 'SpringBoot 原理', link: '/framework/springboot-principle' },
            { text: 'SpringCloud 微服务', link: '/framework/springcloud-microservice' },
            { text: 'MyBatis / MyBatis-Plus', link: '/framework/mybatis' },
            { text: 'Flowable 工作流', link: '/tech-system/backend/flowable-bpmn' },
            { text: 'Flowable 企业级扩展', link: '/tech-system/backend/flowable-enterprise-extensions' },
            { text: 'SpringBoot 概述', link: '/springboot/overview' },
            { text: '前后台管理系统技术栈', link: '/springboot/tech-stack' },
            { text: '单例模式与线程安全', link: '/design-patterns/singleton' },
            { text: '工厂与策略模式', link: '/design-patterns/factory' },
            { text: '观察者与装饰器模式', link: '/design-patterns/observer-decorator' },
            { text: '代理与模板方法', link: '/design-patterns/proxy-template' },
            { text: '重构烂代码实战', link: '/design-patterns/scenario' }
          ]
        },
        languageFiveArticles('/tech-system/backend/python', 'Python', [
          { text: 'Python 技能清单', link: '/tech-system/backend/python/python-skill' }
        ]),
        languageFiveArticles('/tech-system/backend/nodejs', 'Node.js / TypeScript'),
        languageFiveArticles('/tech-system/backend/go', 'Go'),
        languageFiveArticles('/tech-system/backend/csharp', 'C#'),
        {
          text: '后端问题',
          collapsed: true,
          items: [
            { text: '问题总览', link: '/tech-system/backend/problems/' },
            { text: '并发', link: '/tech-system/backend/problems/concurrency' },
            { text: '分布式', link: '/tech-system/backend/problems/distributed' },
            { text: '网络', link: '/tech-system/backend/problems/network' },
            { text: '性能', link: '/tech-system/backend/problems/performance' }
          ]
        }
      ]
    },
    {
      text: '前端工程',
      collapsed: true,
      items: [
        { text: 'Vue 技术栈', link: '/tech-system/frontend/vue-stack' },
        { text: '工程化', link: '/tech-system/frontend/engineering' }
      ]
    },
    {
      text: '数据库',
      collapsed: true,
      items: [
        { text: '面试总览（会审会查）', link: '/database/overview' },
        { text: '工程问题', link: '/database/engineering-problems' },
        { text: '体系与选型', link: '/database/database-stack' },
        { text: '关系型', link: '/database/relational' },
        { text: 'NoSQL', link: '/database/nosql' },
        { text: '时序库', link: '/database/timeseries' },
        { text: '向量库', link: '/database/vector' },
        { text: '缓存体系', link: '/database/caching' },
        { text: '引擎与基础概念', link: '/database/mysql-basics' },
        { text: '索引原理', link: '/database/mysql-index' },
        { text: '事务与锁', link: '/database/mysql-transaction-lock' },
        { text: 'SQL 优化与执行计划', link: '/database/sql-optimization' },
        { text: '慢查询排查', link: '/database/slow-query-scenario' },
        { text: '连接池', link: '/database/connection-pool' },
        { text: '主从与读写分离', link: '/database/master-slave-arch' },
        { text: '分库分表', link: '/database/sharding' }
      ]
    },
    {
      text: '中间件',
      collapsed: true,
      items: [
        { text: 'Redis 总览', link: '/redis/' },
        { text: 'Redis 工程问题', link: '/redis/engineering-problems' },
        { text: 'Redis 高频速查', link: '/redis/overview' },
        { text: 'Redis 面试连环追问', link: '/redis/interview-chain' },
        { text: '基础原理', link: '/redis/01-basics' },
        { text: '数据结构', link: '/redis/data-types' },
        { text: '命令与过期策略', link: '/redis/commands-expire' },
        { text: '穿透/击穿/雪崩', link: '/redis/cache-issues' },
        { text: '持久化', link: '/redis/persistence' },
        { text: '主从/Sentinel/Cluster', link: '/redis/cluster-ha' },
        { text: '分布式锁', link: '/redis/distributed-lock' },
        { text: '并发与限流', link: '/redis/07-concurrency' },
        { text: '消息与延迟队列', link: '/redis/transaction-pubsub' },
        { text: 'BigKey/HotKey/淘汰', link: '/redis/09-performance' },
        { text: '实战场景', link: '/redis/10-practice' },
        { text: '缓存架构设计', link: '/redis/cache-scenario' },
        { text: 'MQ 基础与选型', link: '/mq/overview' },
        { text: 'MQ 工程问题', link: '/mq/engineering-problems' },
        { text: 'MQ 选型对比', link: '/mq/mq-comparison' },
        { text: '消息丢失与可靠性', link: '/mq/message-loss' },
        { text: '重复消费与幂等', link: '/mq/message-duplicate' },
        { text: '消息顺序性', link: '/mq/message-order' },
        { text: '消息积压与死信', link: '/mq/message-accumulation' }
      ]
    },
    {
      text: '系统集成',
      collapsed: true,
      items: [
        { text: '跨语言调用（选型）', link: '/tech-system/integration/cross-language-interop' },
        { text: 'HTTP：Node.js ↔ Python', link: '/tech-system/integration/http-node-python' },
        { text: 'Modbus TCP：Node.js ↔ PLC', link: '/tech-system/integration/modbus-tcp-node-plc' },
        { text: 'Modbus TCP：Python ↔ PLC', link: '/tech-system/integration/modbus-tcp-python-plc' },
        { text: 'S7：Node.js ↔ PLC', link: '/tech-system/integration/s7-comm-node-plc' },
        { text: 'S7：Python ↔ PLC', link: '/tech-system/integration/s7-comm-python-plc' },
        { text: '安全工程问题', link: '/tech-system/security/engineering-problems' },
        { text: 'Web 安全', link: '/tech-system/security/web-security' },
        { text: '安全体系', link: '/tech-system/security/security-stack' }
      ]
    },
    {
      text: '工业与物联网',
      collapsed: true,
      items: [
        { text: '工业数字化实验室', link: '/tech-system/industrial-digitalization/' },
        { text: '00 架构总览', link: '/tech-system/industrial-digitalization/00-architecture-overview' },
        { text: '01 设备接入', link: '/tech-system/industrial-digitalization/01-device-access' },
        { text: '02 数据平台', link: '/tech-system/industrial-digitalization/02-data-platform' },
        { text: '03 实时系统', link: '/tech-system/industrial-digitalization/03-realtime-system' },
        { text: '04 SCADA 可视化', link: '/tech-system/industrial-digitalization/04-scada-visualization' },
        { text: '05 业务抽象', link: '/tech-system/industrial-digitalization/05-business-abstract' },
        { text: '06 MES Lite', link: '/tech-system/industrial-digitalization/06-mes-lite' },
        { text: '07 完整系统', link: '/tech-system/industrial-digitalization/07-full-system' },
        { text: 'Mini MES 项目目标', link: '/tech-system/industrial-digitalization/mini-mes/' },
        { text: 'Mini MES 架构演进', link: '/tech-system/industrial-digitalization/mini-mes/architecture' },
        { text: '判断索引', link: '/tech-system/industrial-digitalization/decisions/' },
        { text: 'V0 为何 Gateway → HTTP', link: '/tech-system/industrial-digitalization/decisions/01-v0-gateway-http' },
        { text: '为何暂不用 MQTT/EMQX', link: '/tech-system/industrial-digitalization/decisions/02-no-mqtt-yet' },
        { text: 'Redis 与 MySQL 怎么分', link: '/tech-system/industrial-digitalization/decisions/03-redis-vs-mysql' },
        { text: '为何第一版不做微服务', link: '/tech-system/industrial-digitalization/decisions/05-no-microservice' },
        { text: '实验室索引', link: '/tech-system/industrial-digitalization/labs/' },
        { text: 'Lab 001 · 设备采集最小闭环', link: '/tech-system/industrial-digitalization/labs/lab-001' },
        { text: '常见 PLC 品牌', link: '/tech-system/plc/common-brands' },
        { text: 'S7 与 Python 采集', link: '/tech-system/plc/s7-python-data-collection' },
        { text: 'S7 速查手册', link: '/tech-system/plc/s7-quick-reference' },
        { text: '物联网项目笔记', link: '/tech-system/backend/iot-project' }
      ]
    },
    {
      text: '部署与运维',
      collapsed: true,
      items: [
        { text: 'CI/CD 流水线', link: '/tech-system/devops/ci-cd-pipeline' },
        { text: 'Docker 容器化（体系）', link: '/tech-system/devops/docker' },
        { text: 'Kubernetes 与 K3s', link: '/tech-system/devops/k8s-k3s' },
        { text: '监控与告警（体系）', link: '/tech-system/devops/monitoring' },
        { text: '监控与可观测', link: '/tech-system/devops/monitoring-observability' },
        { text: 'Windows Docker Desktop', link: '/tech-system/devops/docker-desktop-windows' },
        { text: 'TCP/IP 与网络传输', link: '/network-linux/tcp-ip' },
        { text: 'HTTP 与 HTTPS', link: '/network-linux/http' },
        { text: 'Session/Cookie/跨域', link: '/network-linux/session-cors' },
        { text: '常用 Linux 命令', link: '/network-linux/linux-cmd' },
        { text: 'Linux 线上排查', link: '/network-linux/linux-troubleshooting' },
        { text: 'Docker 容器化部署', link: '/apps/ops/docker-deploy' },
        { text: 'CI/CD 流水线搭建', link: '/apps/ops/ci-cd' },
        { text: 'NAS 自托管服务', link: '/apps/ops/nas-selfhost' },
        { text: 'Nginx 反向代理与 HTTPS', link: '/apps/ops/nginx-ops' },
        { text: '服务监控与告警', link: '/apps/ops/monitor-alert' },
        { text: '代码质量', link: '/tech-system/practices/code-quality' },
        { text: '开发实践', link: '/tech-system/practices/development-practices' }
      ]
    }
  ]
}

/** AI 赋能。
 *  顺序：总览 → 企业（提效 → 智能化 → 创新）
 *       → AI 个人（职业发展 / 学习成长 / 商业探索 / 生活管理）
 *  原 productivity / business / prompts 路径保留，挂在对应个人模块下方。 */
function aiSidebar5() {
  return [
    { text: '总览', collapsed: false, items: [
      { text: 'AI 赋能 · 总览', link: '/ai/' }
    ] },
    {
      text: 'AI 企业 — 提效',
      collapsed: true,
      items: [
        { text: '01 文档与资料自动化', link: '/ai/enterprise/02-efficiency/document-automation' },
        { text: '02 数据整理与报表自动化', link: '/ai/enterprise/02-efficiency/data-reporting' },
        { text: '03 办公协作与内容生成', link: '/ai/enterprise/02-efficiency/office-content' },
        { text: '04 客户沟通与服务提效', link: '/ai/enterprise/02-efficiency/customer-service' },
        { text: '05 企业业务流程自动化', link: '/ai/enterprise/02-efficiency/process-automation' },
        { text: '06 多系统协同与自动执行', link: '/ai/enterprise/02-efficiency/multi-system' }
      ]
    },
    {
      text: 'AI 企业 — 智能化',
      collapsed: true,
      items: [
        { text: '00 智能化方案怎么选', link: '/ai/enterprise/01-intelligence/solution-matrix' },
        { text: '01 企业知识智能化', link: '/ai/enterprise/01-intelligence/knowledge' },
        { text: '02 经营数据智能化', link: '/ai/enterprise/01-intelligence/business-data' },
        { text: '03 生产制造智能化', link: '/ai/enterprise/01-intelligence/manufacturing' },
        { text: '04 设备运维智能化', link: '/ai/enterprise/01-intelligence/equipment' },
        { text: '05 企业视觉智能化', link: '/ai/enterprise/01-intelligence/vision' }
      ]
    },
    {
      text: 'AI 企业 — 创新',
      collapsed: true,
      items: [
        { text: '01 AI 新产品与新服务', link: '/ai/enterprise/03-innovation/new-products' },
        { text: '02 AI 驱动客户运营', link: '/ai/enterprise/03-innovation/customer-ops' },
        { text: '03 个性化产品与服务', link: '/ai/enterprise/03-innovation/personalization' },
        { text: '04 AI 驱动新业务模式', link: '/ai/enterprise/03-innovation/new-business-models' }
      ]
    },
    {
      // 编程实践 + 编程/Agent 提示词并入「AI 编程」分类
      text: 'AI 个人 — 职业发展',
      collapsed: true,
      items: [
        { text: '模块总览', link: '/ai/personal/career/' },
        { text: 'AI 编程', link: '/ai/personal/career/ai-coding' },
        { text: '求职规划', link: '/ai/personal/career/job-planning' },
        { text: 'AI 辅助编程工作流', link: '/ai/productivity/ai-coding-workflow' },
        { text: 'AI 工具与选型', link: '/ai/productivity/tool-selection' },
        {
          text: '开发 Spec / Agents / Skills / Rules',
          collapsed: true,
          items: [
            { text: '开发前', link: '/ai/productivity/dev-spec/01-foundation' },
            { text: '开发中', link: '/ai/productivity/dev-spec/02-lifecycle' },
            { text: '开发后', link: '/ai/productivity/dev-spec/03-quality' },
            { text: 'Agents', link: '/ai/productivity/dev-spec/agents' },
            { text: 'Skills', link: '/ai/productivity/dev-spec/skills' },
            { text: 'Rules', link: '/ai/productivity/dev-spec/rules' }
          ]
        },
        { text: '用 AI 写自动化脚本', link: '/ai/productivity/automation-scripts' },
        { text: '用 AI 解决一个真实问题', link: '/ai/productivity/problem-solving' },
        { text: '文档、周报与沟通提效', link: '/ai/productivity/docs-and-report' },
        { text: '提效复盘', link: '/ai/productivity/efficiency-review' },
        { text: '提示词 · 编程开发', link: '/ai/prompts/coding' },
        { text: '提示词 · 角色与系统', link: '/ai/prompts/agent' }
      ]
    },
    {
      // 学习类提示词并入「技术学习 / 知识管理」
      text: 'AI 个人 — 学习成长',
      collapsed: true,
      items: [
        { text: '模块总览', link: '/ai/personal/growth/' },
        { text: '技术学习', link: '/ai/personal/growth/tech-learning' },
        { text: '英语学习', link: '/ai/personal/growth/english' },
        { text: '知识管理', link: '/ai/personal/growth/knowledge-mgmt' },
        { text: '提示词库总览', link: '/ai/prompts/' },
        { text: '提示词 · 学习与理解', link: '/ai/prompts/learning' }
      ]
    },
    {
      // 写作/创意提示词并入「内容运营」
      text: 'AI 个人 — 商业探索',
      collapsed: true,
      items: [
        { text: '模块总览', link: '/ai/personal/income/' },
        { text: '商业研究', link: '/ai/personal/income/business-research' },
        { text: '产品服务', link: '/ai/personal/income/product-service' },
        { text: '内容运营', link: '/ai/personal/income/content-ops' },
        { text: '经营管理', link: '/ai/personal/income/business-mgmt' },
        { text: '从身边挖掘真实需求', link: '/ai/business/demand-mining' },
        { text: '机会评估框架', link: '/ai/business/opportunity-scan' },
        { text: '副业方向选择与设计', link: '/ai/business/side-business-design' },
        { text: '变现路径与定价', link: '/ai/business/monetization-paths' },
        { text: '低成本 MVP 验证', link: '/ai/business/mvp-validation' },
        { text: 'AI 内容变现案例', link: '/ai/business/case-ai-content' },
        { text: '开发者工具变现案例', link: '/ai/business/case-dev-tools' },
        { text: '项目复盘模板', link: '/ai/business/retro-notes' },
        { text: '提示词 · 写作与表达', link: '/ai/prompts/writing' },
        { text: '提示词 · 创意与内容', link: '/ai/prompts/creation' }
      ]
    },
    {
      // 分析决策提示词并入「辅助决策」
      text: 'AI 个人 — 生活管理',
      collapsed: true,
      items: [
        { text: '模块总览', link: '/ai/personal/life/' },
        { text: '个人管理', link: '/ai/personal/life/personal-mgmt' },
        { text: '家庭管理', link: '/ai/personal/life/family-mgmt' },
        { text: '辅助决策', link: '/ai/personal/life/decision-assist' },
        { text: '提示词 · 分析与决策', link: '/ai/prompts/analysis' }
      ]
    },
    {
      text: 'AI 个人 — AI 应用开发',
      collapsed: true,
      items: [
        { text: '总览 · 八大核心模块', link: '/ai/personal/ai-dev/' },
        { text: '01 模型接入与管理', link: '/ai/personal/ai-dev/01-model-api' },
        { text: '02 Prompt 工程', link: '/ai/personal/ai-dev/02-prompt' },
        { text: '03 RAG 知识库', link: '/ai/personal/ai-dev/03-rag' },
        { text: '04 Agent 智能体', link: '/ai/personal/ai-dev/04-agent' },
        { text: '05 Workflow 工作流编排', link: '/ai/personal/ai-dev/05-workflow' },
        { text: '06 MCP 与外部工具集成', link: '/ai/personal/ai-dev/06-mcp-tools' },
        { text: '07 多模态 AI', link: '/ai/personal/ai-dev/07-multimodal' },
        { text: '08 AI 工程化与评估', link: '/ai/personal/ai-dev/08-engineering' }
      ]
    }
  ]
}

/** 关于我：文章平铺，无二级分组 */
function aboutSidebar5() {
  return [
    {
      text: '关于我',
      collapsed: false,
      items: [
        { text: '个人介绍', link: '/about/' },
        { text: '我的理念', link: '/about/philosophy' },
        { text: '面试准备指南', link: '/about/interview' },
        { text: '个人简历', link: '/about/my-resume' }
      ]
    }
  ]
}

/** 学习笔记入口页与技术体系共用同一套侧栏 */
function notesSidebar() {
  return techSidebar5()
}

function productsSidebar() {
  return [
    {
      text: '独立产品',
      collapsed: false,
      items: [
        { text: '总览', link: '/products/' },
        { text: '洛生活 V1.0 · 产品与视觉设计方案', link: '/products/luoshenghuo' }
      ]
    }
  ]
}

const base = '/my-vitepress-site/'

export default defineConfig({
  title: "一口三个馍",
  description: "Java 全栈开发 · AI 应用工程 · 个人学习笔记与技术作品集",
  base,
  // 本地安全验证：通过 VITEPRESS_OUT_DIR 把产物输出到独立目录，避免清空 dist。
  // 未设置时使用 VitePress 默认 docs/.vitepress/dist，CI 部署行为不变。
  outDir: process.env.VITEPRESS_OUT_DIR || undefined,
  ignoreDeadLinks: true,
  // 页面底部显示 Git 最后提交时间（CI 需 fetch-depth: 0）
  lastUpdated: true,

  // Head 配置 - 用于设置 favicon 等 meta 标签
  head: [
    ['link', { rel: 'icon', href: `${base}logo.svg` }]
  ],
  
  themeConfig: {
    // Logo 配置
    logo: '/logo.svg',
    
    // 一级栏目：首页 / 产品实例 / 解决方案 / AI / 学习笔记 / 关于我
    // 一级导航不设下拉菜单，各栏目的分类统一放在左侧 sidebar。
    nav: [
      { text: '首页', link: '/' },
      {
        text: '产品实例',
        link: '/instances/',
        activeMatch: '^\\/(instances|apps)(\\/|$)'
      },
      {
        text: '独立产品',
        link: '/products/',
        activeMatch: '^\\/products(\\/|$)'
      },
      {
        text: '解决方案',
        link: '/scenarios/',
        activeMatch: '^\\/scenarios(\\/|$)'
      },
      { text: 'AI 赋能', link: '/ai/', activeMatch: '^\\/ai(\\/|$)' },
      {
        text: '学习笔记',
        link: '/tech-system/',
        activeMatch: '^\\/(notes|tech-system|java|database|redis|framework|mq|network-linux|design-patterns|springboot)(\\/|$)'
      },
      { text: '关于我', link: '/about/', activeMatch: '^\\/(about|guide)(\\/|$)' }
    ],

    sidebar: {
      '/': [
        {
          text: '关于本站',
          collapsed: true,
          items: [
            { text: '网站介绍', link: '/about/' }
          ]
        }
      ],
      // 产品实例 / 应用实践；OpenBiz、部署运维不进主侧栏
      '/apps/': matrixSidebar('apps'),
      '/apps/ops/': techSidebar5(),
      '/apps/openbiz/': openbizSidebar(),
      '/instances/': matrixSidebar('instances'),
      // 独立产品（自研产品方案与设计）
      '/products/': productsSidebar(),
      // 技术体系 / 学习笔记
      '/tech-system/': techSidebar5(),
      '/java/': techSidebar5(),
      '/database/': techSidebar5(),
      '/redis/': techSidebar5(),
      '/framework/': techSidebar5(),
      '/mq/': techSidebar5(),
      '/network-linux/': techSidebar5(),
      '/design-patterns/': techSidebar5(),
      '/springboot/': techSidebar5(),
      // 解决方案（独立一级栏目）：7 篇文章按主题分三组，与顶部导航对应
      '/scenarios/': scenarioSidebar(),
      // AI 实践（5 类）
      '/ai/': aiSidebar5(),
      // 关于我（5 类）
      '/about/': aboutSidebar5(),
      // 学习笔记总入口
      '/notes/': notesSidebar(),
      '/guide/': guideSidebar()
    },

    // 本地全文搜索
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索笔记',
                buttonAriaLabel: '搜索笔记'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          }
        }
      }
    },

    socialLinks: [
      {
        icon: {
          // 内联 SVG，避免依赖 api.iconify.design（国内常加载失败导致图标空白）
          svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>GitHub</title><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
        },
        link: 'https://github.com/gao-shu',
        ariaLabel: 'GitHub'
      },
      {
        icon: {
          svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Gitee</title><path fill="#C71D23" d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.016 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.592.592 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z"/></svg>'
        },
        link: 'https://gitee.com/gaoshuteacher',
        ariaLabel: 'Gitee'
      }
    ],

    outline: {
      level: 'deep',
      label: '目录'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    outlineTitle: '目录',
    lastUpdatedText: '最后更新',
    
    editLink: {
      pattern: 'https://github.com/gao-shu/my-vitepress-site/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页面'
    }
  },

  markdown: {
    lineNumbers: true,
    image: {
      lazyLoading: true
    },
    // 不要配置 markdown.languages 白名单，除非你能覆盖全站用到的所有语言；
    // 误写（例如把反引号当成语言 id）会导致 Shiki 启动失败。
  },

  vite: {
    server: {
      host: '0.0.0.0',  // 监听所有网络接口，允许外部访问（用于端口转发）
      port: 6173,       // 本地开发服务器端口
      strictPort: false, // 如果端口被占用，自动尝试下一个可用端口
      hmr: {
        host: '0.0.0.0',  // HMR 也监听所有接口
        protocol: 'ws'    // WebSocket 协议
      },
      cors: true,  // 启用 CORS，允许跨域访问
      // 允许所有来源访问（用于端口转发场景）
      origin: '*',
      allowedHosts: ['learncom.cn', 'localhost', '.local', '192.168.31.171']
    }
  }
})
