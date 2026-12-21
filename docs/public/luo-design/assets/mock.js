/* 洛生活 V1.0 · 统一模拟数据（设计展示站专用）
   说明：所有页面共用此份数据；正式开发时替换为后端接口。 */

const LUO = {
  /* ---------- 地点 ---------- */
  places: [
    {
      id: "longmen", name: "龙门石窟", char: "龍", tone: "pine",
      category: "文化古迹", tags: ["世界文化遗产", "历史", "必看"],
      price: 90, priceText: "门票 ¥90", time: "half",
      interests: ["历史", "文化", "自然"],
      transport: ["公交 71/77 路", "高铁龙门站下车即达", "自驾停车场 ¥10"],
      address: "洛龙区龙门镇龙门大道", hours: "08:00 - 18:00（17:00 停止入园）",
      desc: "伊水两岸，十万余尊造像绵延四百年。卢舍那大佛的微笑，是洛阳给世界的一张脸。",
      tips: ["西山石窟为精华，预留 2 小时", "夜游场需另行购票，灯光下的卢舍那值得一看"],
      score: 4.9, heat: 9800,
    },
    {
      id: "baima", name: "白马寺", char: "寺", tone: "moss",
      category: "文化古迹", tags: ["中国第一古刹", "齐云塔", "国际佛殿苑"],
      price: 35, priceText: "门票 ¥35", time: "half",
      interests: ["历史", "文化", "休闲"],
      transport: ["公交 56 路", "自驾停车场免费"],
      address: "洛龙区白马寺镇洛白路", hours: "07:30 - 18:00",
      desc: "东汉永平求法，佛教在这里第一次落地中原。印度、泰国、缅甸风格佛殿齐聚一寺，一步一国。",
      tips: ["齐云塔院的塔影适合清晨拍", "出口处的伽蓝殿别错过"],
      score: 4.8, heat: 8600,
    },
    {
      id: "luoyi", name: "洛邑古城", char: "邑", tone: "dusk",
      category: "街区夜游", tags: ["免费", "汉服打卡", "夜游"],
      price: 0, priceText: "免费（需预约）", time: "half",
      interests: ["休闲", "文化", "美食"],
      transport: ["地铁 1 号线青年宫站", "自驾文峰塔停车场"],
      address: "老城区九都路与柳林街交叉口", hours: "09:00 - 22:00",
      desc: "文峰塔下的古城街区，夜幕亮灯后全是襦裙曳地的汉服身影。不穿汉服也值得来喝一碗不翻汤。",
      tips: ["提前在公众号预约入场", "每周一大部分场馆闭门，夜景照常"],
      score: 4.7, heat: 9200,
    },
    {
      id: "cross", name: "老城十字街", char: "街", tone: "clay",
      category: "美食街区", tags: ["免费", "夜市", "小吃"],
      price: 40, priceText: "人均 ¥40", time: "half",
      interests: ["美食", "休闲"],
      transport: ["地铁 1 号线青年宫站步行 5 分钟", "自驾建议停丽景门停车场"],
      address: "老城区兴华街与西大街交会", hours: "全天，夜市 18:00 后最盛",
      desc: "不翻汤、牛肉汤、浆面条、涮牛肚——洛阳味道的四梁八柱都在这条街上，从街头吃到巷尾。",
      tips: ["晚上 7 点后人气最旺", "先逛丽景门再进街，动线更顺"],
      score: 4.6, heat: 8900,
    },
    {
      id: "lijingmen", name: "丽景门", char: "麗", tone: "dusk",
      category: "文化古迹", tags: ["古城门", "登楼远眺", "老城门户"],
      price: 30, priceText: "门票 ¥30（含城楼）", time: "1h",
      interests: ["历史", "文化", "休闲"],
      transport: ["地铁 1 号线青年宫站步行 6 分钟", "自驾丽景门停车场 ¥5"],
      address: "老城区西门口", hours: "08:30 - 19:00",
      desc: "『不到丽景门，枉来洛阳城』。城楼上有老城全景，门洞里就是十字街的烟火。",
      tips: ["与十字街连逛动线最顺", "傍晚登楼可同看城墙与夜市亮灯"],
      score: 4.4, heat: 7300,
    },
    {
      id: "museum", name: "洛阳博物馆", char: "博", tone: "ink",
      category: "博物馆", tags: ["免费", "需预约", "国家一级"],
      price: 0, priceText: "免费（需预约）", time: "half",
      interests: ["历史", "文化", "亲子"],
      transport: ["公交 77 路", "自驾停车方便"],
      address: "洛龙区聂泰路", hours: "周二至周日 09:00 - 17:00",
      desc: "十三朝的家底都在这里：东汉石辟邪、曹魏白玉杯、唐三彩黑釉马。看懂一件，就看懂洛阳一千年。",
      tips: ["周一闭馆", "河洛文明展为基本陈列，先看它再逛专题馆"],
      score: 4.9, heat: 7800,
    },
    {
      id: "yingtian", name: "应天门", char: "門", tone: "pine",
      category: "文化古迹", tags: ["夜景", "灯光秀", "遗址"],
      price: 55, priceText: "门票 ¥55（含遗址层）", time: "1h",
      interests: ["历史", "文化", "休闲"],
      transport: ["地铁 1 号线应天门站", "自驾停车场 ¥5/次"],
      address: "老城区定鼎南路", hours: "09:00 - 21:30（夜场灯光秀 20:00）",
      desc: "隋唐洛阳城宫城正门，武则天登基的地方。如今的灯光秀把城门楼变成一面流动的历史幕布。",
      tips: ["灯光秀免费观看，进遗址层需门票", "站在广场中轴线上拍照最出片"],
      score: 4.7, heat: 9500,
    },
    {
      id: "mingtang", name: "明堂天堂", char: "堂", tone: "bronze",
      category: "文化古迹", tags: ["隋唐", "武则天", "亲子"],
      price: 55, priceText: "门票 ¥55", time: "1h",
      interests: ["历史", "文化", "亲子"],
      transport: ["地铁 1 号线应天门站步行 3 分钟"],
      address: "老城区中州中路与定鼎路交叉口", hours: "09:00 - 21:00",
      desc: "武则天的礼制明堂与礼佛天堂原址复建，内部有隋唐遗址坑展示，孩子能直观看到『城叠着城』。",
      tips: ["与应天门联票更划算", "天堂顶层可俯瞰老城全貌"],
      score: 4.5, heat: 7200,
    },
    {
      id: "erlitou", name: "二里头夏都遗址博物馆", char: "夏", tone: "clay",
      category: "博物馆", tags: ["免费", "需预约", "最早的中国"],
      price: 0, priceText: "免费（需预约）", time: "half",
      interests: ["历史", "文化", "亲子"],
      transport: ["自驾约 40 分钟", "公交 910 路"],
      address: "偃师区翟镇镇二里头村", hours: "周二至周日 09:00 - 17:00",
      desc: "3800 年前的『最早中国』。绿松石龙形器出土于此，华夏文明的第一条龙盘在这里。",
      tips: ["周一闭馆", "适合与偃师周边一日游串联"],
      score: 4.8, heat: 5600,
    },
    {
      id: "wangcheng", name: "王城公园", char: "園", tone: "moss",
      category: "公园休闲", tags: ["免费", "牡丹", "动物园"],
      price: 0, priceText: "免费（牡丹花会期除外）", time: "half",
      interests: ["休闲", "亲子", "自然"],
      transport: ["地铁 1 号线王城公园站直达"],
      address: "西工区中州中路 312 号", hours: "06:00 - 21:30",
      desc: "建在东周王城遗址上的公园，春天牡丹开得像打翻的调色盘，园内还藏着一个小动物园。",
      tips: ["4 月花会期需购票，游客量大", "大象馆喂食时间在上午"],
      score: 4.6, heat: 8100,
    },
    {
      id: "luopu", name: "洛浦公园", char: "洛", tone: "ink",
      category: "公园休闲", tags: ["免费", "骑行", "滨水"],
      price: 0, priceText: "免费", time: "1h",
      interests: ["休闲", "自然", "运动"],
      transport: ["沿洛河两岸多个入口", "共享单车/步行皆宜"],
      address: "洛河两岸，全线约 20 公里", hours: "全天开放",
      desc: "沿洛河的带状公园，晨练、骑行、放风筝的本地人日常。想看洛阳人怎么生活，傍晚来这就对了。",
      tips: ["傍晚日落时分洛河水面最美", "适合安排在行程末尾放松"],
      score: 4.5, heat: 6400,
    },
    {
      id: "guanlin", name: "关林", char: "關", tone: "pine",
      category: "文化古迹", tags: ["关公", "古柏", "碑刻"],
      price: 40, priceText: "门票 ¥40", time: "1h",
      interests: ["历史", "文化"],
      transport: ["公交 39/58 路", "自驾停车场 ¥5"],
      address: "洛龙区关林镇关林南路", hours: "08:00 - 18:00",
      desc: "埋葬关公首级之地，数千株古柏肃立千年。舞楼、仪门、拜殿一路走深，是认识关公信仰的最佳现场。",
      tips: ["古柏区地面湿滑注意脚下", "与龙门石窟同方向，可串联"],
      score: 4.4, heat: 4800,
    },
    {
      id: "shuixi", name: "水席老店（真不同）", char: "宴", tone: "clay",
      category: "美食体验", tags: ["洛阳水席", "老字号", "人均适中"],
      price: 80, priceText: "人均 ¥80", time: "half",
      interests: ["美食", "文化", "亲子"],
      transport: ["地铁 1 号线老集站步行 8 分钟"],
      address: "老城区建安街（老城店）", hours: "11:00 - 14:00 / 17:00 - 20:30",
      desc: "洛阳水席二十四道，连汤带水、酸辣开胃，是武则天时期的宫廷宴席规矩传到民间的活化石。",
      tips: ["牡丹燕菜必点", "4 人以上点『24 回』全套更划算"],
      score: 4.6, heat: 7600,
    },
  ],

  /* ---------- 体验方案 ---------- */
  plans: [
    {
      id: "plan-shendu", title: "神都一日 · 从夏都到盛唐", emoji: "🏯", tone: "pine",
      budget: 145, duration: "一天", fit: ["历史爱好者", "首次来洛阳"],
      why: "一天走完『最早的中国』到武则天的神都，时间线完整，费用可控。",
      stops: [
        { placeId: "erlitou", time: "09:00 - 11:30", note: "先看文明源头，绿松石龙不可错过" },
        { placeId: "museum", time: "13:30 - 15:30", note: "回城看十三朝家底，河洛文明展为主线" },
        { placeId: "yingtian", time: "17:00 - 20:30", note: "白天逛遗址层，晚上留在广场看灯光秀收官" },
      ],
    },
    {
      id: "plan-oldcity", title: "老城慢游 · 一街一塔一碗汤", emoji: "🏮", tone: "clay",
      budget: 70, duration: "半天", fit: ["家庭出游", "吃货"],
      why: "全程低花费，以吃和散步为主，老人孩子都走得动。",
      stops: [
        { placeId: "lijingmen", time: "15:00 - 16:30", note: "登丽景门城楼，先看老城全貌" },
        { placeId: "cross", time: "17:00 - 18:30", note: "晚饭在十字街解决，牛肉汤打底" },
        { placeId: "luoyi", time: "19:00 - 21:00", note: "夜游洛邑古城，文峰塔亮灯后最佳" },
      ],
    },
    {
      id: "plan-shilin", title: "石窟与古刹 · 伊水访古", emoji: "🪨", tone: "moss",
      budget: 165, duration: "一天", fit: ["文化爱好者", "摄影爱好者"],
      why: "龙门与白马寺同在南线，交通顺路，一天把两处世界级遗产走透。",
      stops: [
        { placeId: "baima", time: "08:30 - 11:00", note: "清晨人少，齐云塔院光影最好" },
        { placeId: "longmen", time: "13:00 - 17:30", note: "下午进西山石窟，日斜时卢舍那面向西最上相" },
      ],
    },
    {
      id: "plan-family", title: "遛娃一日 · 公园与遗址", emoji: "🦌", tone: "ink",
      budget: 60, duration: "一天", fit: ["亲子家庭"],
      why: "门票近乎为零，动线宽松，孩子有动物有遗址有草坪。",
      stops: [
        { placeId: "wangcheng", time: "09:00 - 12:00", note: "上午逛动物园，喂食别错过" },
        { placeId: "luopu", time: "14:00 - 15:30", note: "午后沿洛河骑车消食" },
        { placeId: "mingtang", time: "16:00 - 18:00", note: "遗址坑里看『城摞城』，给孩子讲武则天" },
      ],
    },
  ],

  /* ---------- 内容（生活 + 文化） ---------- */
  articles: [
    {
      id: "a-shuixi", title: "一碗水席里的神都气象", char: "宴", tone: "clay",
      type: "life", topic: "美食", date: "12-18", placeIds: ["shuixi", "cross"],
      summary: "二十四道连汤带水的洛阳水席，为什么被称为『流动的盛唐』？",
      paragraphs: [
        "洛阳水席的名字，来自它『水陆俱陈、上菜如流水』的规矩。二十四道菜热菜全部带汤，酸辣为骨，这在干燥的北方是个异类——但放在洛阳，一切都合理了。",
        "武则天时代的宫廷宴饮传到民间，牡丹燕菜把一朵牡丹开在蛋糊之上，萝卜丝成了花瓣。你在老城any一家老店里吃到它，吃到的其实是神都的余味。",
        "如今吃水席不必排场：十字街口的小馆一碟燕菜一碗汤，人均三四十元也能尝到完整的规矩。先酸后辣，最后以一道鸡蛋汤收尾，洛阳人管它叫『滚蛋汤』，戏谑里全是生活。",
      ],
    },
    {
      id: "a-yeming", title: "洛邑古城夜游指南", char: "夜", tone: "dusk",
      type: "life", topic: "休闲", date: "12-15", placeIds: ["luoyi", "cross"],
      summary: "汉服、文峰塔、不翻汤——免费的夜，也能玩出层次感。",
      paragraphs: [
        "洛邑古城的夜，是从文峰塔第一盏灯亮起开始的。免费入园（记得预约），穿不穿汉服都行，但光影落在襦裙上的时候，你会想租一套。",
        "推荐的动线：从南门进，先绕新潭水系一圈拍倒影，再进非遗工坊区看唐三彩上釉，最后到出口附近的小摊喝一碗热不翻汤收尾。",
        "时间选工作日的晚上，人少一半。带孩子的家庭注意，古城内石板路多，婴儿车不太友好。",
      ],
    },
    {
      id: "a-wuzetian", title: "武则天与她的神都", char: "周", tone: "pine",
      type: "culture", topic: "历史人物", date: "12-10", placeIds: ["yingtian", "mingtang"],
      summary: "中国唯一的女皇帝为什么选择洛阳？应天门的灯光里有答案。",
      paragraphs: [
        "公元 690 年，武则天在洛阳登基，改国号为周。她把都城定在洛阳而非长安，除政治考量外，还有一个朴素的理由——这里的漕运能养活百万人。",
        "应天门是神都宫城的正门。今天你看到的城楼是保护性复建，但脚下的遗址层是真的：五条门道、车辙印、城台夯土，都在原位。",
        "逛明堂天堂时留意地面的玻璃展示坑——唐宋两个时代的建筑基址上下叠压，洛阳『城摞城』的奇观，在这里一眼千年。",
      ],
    },
    {
      id: "a-baijuyi", title: "白居易在香山的十八年", char: "白", tone: "moss",
      type: "culture", topic: "历史人物", date: "12-06", placeIds: ["longmen", "baima"],
      summary: "诗人晚年隐居龙门香山，号『香山居士』——他让伊阙变成了诗。",
      paragraphs: [
        "会昌年间，七十三岁的白居易出资开凿八节滩、九峭石，方便夜行船工。两年后他葬于琵琶峰，墓在龙门东山，与卢舍那隔水相望。",
        "今天的白园里，中外诗人立碑纪念。日本空海、韩国崔致远……龙门不只是石窟，还是东亚汉文化圈的共同记忆。",
        "游龙门的正确姿势：西山看完石窟，过桥到东山，顺路拜谒白园，一天之内从造像走到诗歌。",
      ],
    },
    {
      id: "a-tangsancai", title: "唐三彩：从陪葬品到洛阳名片", char: "彩", tone: "bronze",
      type: "culture", topic: "非遗与民俗", date: "12-02", placeIds: ["museum", "erlitou"],
      summary: "黄绿白三色釉陶，为什么叫『三彩』？孟津南石山村的手艺人还在守着窑火。",
      paragraphs: [
        "唐三彩其实是多色低温釉陶，黄、绿、白为主色而已。它盛产于盛唐，主要用于陪葬——骆驼、马、仕女俑，是唐人对身后世界的想象。",
        "清末修陇海铁路，邙山唐墓被冲开，三彩重见天日。孟津南石山村的匠人们重新烧出了失传的釉色，这门手艺传到今天已是国家级非遗。",
        "在洛阳博物馆看完真品，可以去非遗工坊体验上釉。釉料流动不可控，每一件都独一无二——这正是三彩的魅力。",
      ],
    },
    {
      id: "a-hehe", title: "河图洛书：河洛文化的原点", char: "河", tone: "ink",
      type: "culture", topic: "河洛文化", date: "11-28", placeIds: ["museum"],
      summary: "『河出图，洛出书』——两句古语如何塑造了整个华夏的宇宙观？",
      paragraphs: [
        "《易·系辞》说『河出图，洛出书，圣人则之』。传说龙马负图出于黄河，神龟载书出于洛水——洛阳，正是这个传说的发生地。",
        "河图洛书被视为阴阳五行术数之源，宋代匠人把它画成黑白点阵，至今仍在数学史里被认真讨论。",
        "孟津会盟镇的龙马负图寺值得一看，与洛阳博物馆的河洛文明展对照着逛，你会发现『最早的中国』不是一句口号。",
      ],
    },
  ],

  /* ---------- 排行榜定义 ---------- */
  rankings: [
    { id: "free", name: "免费体验榜", rule: (p) => p.price === 0, sort: "heat", note: "零门槛，体验不打折" },
    { id: "cheap", name: "低价体验榜", rule: (p) => p.price > 0 && p.price <= 50, sort: "score", note: "人均 50 元以内，好看更好玩" },
    { id: "food", name: "平价美食榜", rule: (p) => p.interests.includes("美食"), sort: "heat", note: "人均可控，本地人常去" },
    { id: "family", name: "亲子体验榜", rule: (p) => p.interests.includes("亲子"), sort: "score", note: "孩子尽兴，大人省心" },
    { id: "value", name: "高性价比榜", rule: () => true, sort: "value", note: "按评分与人均综合排序" },
    { id: "culture", name: "文化探索榜", rule: (p) => p.interests.includes("历史") || p.interests.includes("文化"), sort: "score", note: "十三朝的家底，按口碑排" },
  ],

  /* ---------- 文化频道主题 ---------- */
  cultureTopics: [
    { id: "history", name: "洛阳历史", icon: "📜" },
    { id: "人物", name: "历史人物", icon: "🖋️" },
    { id: "古建筑", name: "古建筑与遗址", icon: "🏛️" },
    { id: "河洛文化", name: "河洛文化", icon: "☯️" },
    { id: "非遗与民俗", name: "非遗与民俗", icon: "🎨" },
    { id: "城市记忆", name: "老照片与城市记忆", icon: "📷" },
  ],
};

/* 工具函数 */
LUO.placeById = (id) => LUO.places.find((p) => p.id === id);
LUO.articleById = (id) => LUO.articles.find((a) => a.id === id);
LUO.planById = (id) => LUO.plans.find((p) => p.id === id);
LUO.articlesByType = (type) => LUO.articles.filter((a) => a.type === type);
LUO.articlesByTopic = (topic) => LUO.articles.filter((a) => a.topic === topic);
