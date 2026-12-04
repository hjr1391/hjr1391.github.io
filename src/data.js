// 全站核心数据：动态得到打卡天数、个人灵魂主线、跨界成长时间线、主业档案、自组织论文、长期主义印记与 6 篇博客手记

export function getDedaoDays() {
  const baseUtc = Date.UTC(2026, 10, 24); // 2026-11-24 为 3607 天
  const nowCst = new Date(Date.now() + 8 * 3600 * 1000);
  const todayUtc = Date.UTC(nowCst.getUTCFullYear(), nowCst.getUTCMonth(), nowCst.getUTCDate());
  const diffDays = Math.max(0, Math.floor((todayUtc - baseUtc) / 86400000));
  return 3607 + diffDays;
}

export const DEDAO_DAYS = getDedaoDays();
export const DEDAO_DAYS_FMT = DEDAO_DAYS.toLocaleString('en-US');

export const PROFILE = {
  name: '黄景然 · Gary',
  dedaoNick: '吉均',
  dedaoDays: DEDAO_DAYS,
  dedaoDaysFmt: DEDAO_DAYS_FMT,
  city: '上海',
  wechat: 'Hjr_12321',
  xhs: '@景然在折腾',
  mp: '@景然在折腾',
  githubUser: 'hjr1391',
  githubUrl: 'https://github.com/hjr1391',
  labUrl: 'https://github.com/another-solution-lab',
  labDesignUrl: 'https://another-solution-lab.github.io/design-system/',
  csdnUrl: 'https://blog.csdn.net/m0_51246196?type=blog',
  gameUrl: 'https://hjr1391.github.io/saltfall/',
  cozyPlayUrl: 'https://hjr1391.github.io/midnight-tiny-desk/',
  humanCheckUrl: 'https://hjr1391.github.io/human-purity-test/',
  rechargeUrl: 'http://gravity-ai.pro/',
  miniProgramToken: '#小程序://吃啥助手/YHgBu8P7AGMwvxf',
  motto: '我要剑指星辰，即便错过了群星，也可降落在云端。',
  hundunQuote: '七年前着迷于哲科思维、第一性原理与自组织涌现；七年后 AI 时代越来越快，提醒自己更慢一点、更深一点、更向内一点——事为人所用，而非人为事所用。',
  bio: '从复杂性科学跨界到国产边缘 AI 芯片，喜欢把复杂事情拆简单、交给系统跑。白天推进 RISC-V / TopsBot 具身智能闭环，下班一边和伙伴做「第二引擎」，一边把脑子里的点子做成开源小作品。',
  badges: [
    '☕ 上海 · 冰美式驱动',
    '🌀 复杂性科学 & 自组织',
    '🦾 RISC-V / TopsBot 具身闭环',
    `📚 得到 915 顶尖 · ${DEDAO_DAYS_FMT} 天`
  ],
  nowList: [
    '目前正基于 TopsBot（RISC-V / EA6530）推进具身智能真实落地（不讲概念），探索世界模型与 Sim2Real 场景',
    '与伙伴推进「第二引擎」，帮硬核科技与工业企业搭 24h AI 数字市场部',
    '持续在 GitHub (@hjr1391) 开源个人小作品，业余打磨 Just Use English 与 LensNote，保持长期写作与学习'
  ]
};

export const SWARM_PAPER = {
  citation: '刘磊, 黄景然, 赵佳佳, 黄宇玲, 高岩. 揭示生物集群系统内部信息耦合机制的深度网络模型[J]. 控制与决策, 2023, 38(5): 1403-1411.',
  journal: '《控制与决策》· EI / CSCD 权威核心期刊',
  award: '第十六届中国研究生电子设计竞赛 全国一等奖',
  lab: '上海理工大学 · 系统工程硕士（机器人集群智能实验室）',
  summary: '没有全局中心指挥官，仅靠个体基于局部邻域（如 nearest-one 与视觉压力）的简单交互规则，整个群体就能从杂乱无章自发涌现出高度协调的旋转涡旋秩序。'
};

export const THREE_PILLARS = [
  {
    id: 'career',
    focusKey: 'arm',
    tag: '01 · 芯片与具身主业',
    title: '基于 TopsBot（RISC-V / EA6530）推进具身智能闭环',
    summary: '围绕国产 RISC-V 边缘 AI SoC（EA6530）与 TopsBot 平台，从芯片定义、生态协同到端侧机械臂抓取、机器人“小脑”与 AI 内窥镜落地。',
    actionLabel: '看主业实绩 & 聚焦机械臂 →'
  },
  {
    id: 'engine',
    focusKey: 'engine',
    tag: '02 · 商业新解法',
    title: '另一种解 × 第二引擎（SECOND ENGINE）',
    summary: '专为科技与工业企业打造的 24 小时 AI Agent 数字市场部 —— 让好产品被发现，让好生意主动发生。',
    actionLabel: '了解第二引擎 & 聚焦灯牌 →'
  },
  {
    id: 'origin',
    focusKey: 'swarm',
    tag: '03 · 科学原点 & 个人造物',
    title: '从自组织涌现到 1.1 MB 纯 AI 造物桌',
    summary: '研究生发《控制与决策》研究集群涌现，下班用 AI 搓 32×32 像素屏、3D 游戏与实用小程序：事为人所用。',
    actionLabel: '看自组织视频 & 亲手调参 →'
  }
];

export const VALUE_OFFERS = [
  {
    who: '如果你是芯片 / 机器人 / 具身赛道同行',
    offer: '可交流基于 TopsBot（RISC-V / EA6530）做具身智能真机落地、世界模型与 Sim2Real 场景探索、端侧多模态应用，以及主流边缘算力平台对比。',
    cta: '看主业档案',
    targetView: 'career'
  },
  {
    who: '如果你是科技、仪器或工业企业负责人',
    offer: '可通过「第二引擎」了解如何用 AI Agent 搭起 24 小时运转的专业选型内容、GEO 布局与主动获客体系，破除“好产品酒香巷子深”。',
    cta: '了解第二引擎',
    targetDrawer: 'engine'
  },
  {
    who: '如果你是复杂性科学 / AI 玩家 / 终身学习同好',
    offer: '欢迎玩玩书桌上的「自组织涡旋沙盒」「32×32 像素屏」和 1.1 MB 3D 游戏，来得到做同学，或加微信约杯冰美式聊聊。',
    cta: '玩自组织沙盒',
    targetDrawer: 'swarm'
  }
];

export const CAREER_HIGHLIGHTS = [
  {
    kicker: '01 · MARKET DISCOVERY → R&D INPUT',
    title: '市场前沿调研：把一线客户需求转化为研发输入',
    desc: '高频深入张江具身、安博会、工博会等行业现场，建联 20+ 机器人整机厂、控制器厂商与社区伙伴，系统对比 Jetson、昇腾、RK3588、地平线等主流平台，将真实痛点反哺芯片 SDK 需求规划、ModelZoo 基准与端侧多模态（以文搜图、以文设警、智能复核等）产品定义。'
  },
  {
    kicker: '02 · HANDS-ON PROOF · TOPSBOT / EA6530',
    title: '动手跑通真机：把芯片算力做成可验证的开发套件',
    desc: '拒绝纸上谈兵，基于国产 RISC-V 边缘 AI SoC（EA6530）与 TopsBot 平台亲手跑通双摄采集、LeRobot ACT 端侧机械臂抓取与 65ms 边缘视觉闭环，建设开发者作品空间参考案例，让技术能力一眼可见、上手即跑。'
  },
  {
    kicker: '03 · 0→1 COMMERCIAL LOOP · SIM2REAL',
    title: '聚焦真实商业落地：具身智能、世界模型与多场景验收',
    desc: '围绕国产 RISC-V SoC 从 0 到 1 的商业闭环探索，面向机器人“小脑”、AI 医疗内窥镜与智能安防推进客户现场验证；同时不讲空概念，持续探索世界模型（World Models）的实际落地应用与 Sim2Real 场景。'
  },
  {
    kicker: '04 · TECHNICAL WRITING · 11W+ READS',
    title: '持续公开写作：把一线工程与市场体感沉淀为影响力',
    desc: '坚持输出面向工程师与行业伙伴的深度拆解文章（覆盖边缘 AI 芯片、具身生态与实战踩坑），独立沉淀 7+ 份行业竞品研报，个人 CSDN 技术博客累计阅读量 11W+。'
  }
];

export const GROWTH_TIMELINE = [
  {
    period: '2015 – 2019',
    tag: '跨界打底 · 三颗种子',
    title: '工程管理本科 + 华理英语辅修 · 从科学仪器市场到结缘系统工程',
    desc: `本科读工程管理（华理英语辅修），曾7天自学设计与自动化脚本从零搭起科学仪器公司市场部；因 AlphaGo 击败李世石埋下 AI 种子，经老师指路系统工程、受混沌自组织启蒙并读完《蚕丝：钱学森传》笃定跨考；得到坚持 ${DEDAO_DAYS_FMT} 天（915 顶尖）。`
  },
  {
    period: '2020 – 2023',
    tag: '复杂性科学 · 早八晚十与春节炼丹',
    title: '跨考系统工程硕士 · 机器人集群智能实验室',
    desc: '在还没有 AI 编程助手的年代，与恩师刘磊老师每天早 8 点到晚 10 点并肩一行行抠代码；春节回家用向日葵远程 + 自写 UiBot（RPA）自动化脚本昼夜跑课题组 3080 显卡调参，最终在《控制与决策》发表论文并获研电赛全国一等奖。'
  },
  {
    period: '2023 – 至今',
    tag: '芯片与具身主业 · 真实落地',
    title: '边缘 AI SoC 芯片市场经理 & TopsBot 具身智能落地',
    desc: '围绕 EA6530 与 TopsBot 平台，穿梭于芯片研发、SDK/ModelZoo 产品化与 20+ 机器人/医疗/安防客户现场之间，坚持不讲空概念，正持续推进端侧具身闭环、世界模型落地与 Sim2Real 场景探索。'
  },
  {
    period: '持续生长中',
    tag: '另一种解 · 事为人所用',
    title: '发起「第二引擎」& 保持 7 年混沌思考与个人造物',
    desc: '横跨 7 年混沌大课的反思，提醒自己在越来越卷的 AI 时代“更慢一点、更深一点、更向内一点”。对外用「第二引擎」帮科技工业企业搭 24h AI 市场部；对内用 AI 搓游戏、写像素屏，始终让系统为人服务。'
  }
];

export const YEARLY_EVOLUTION = [
  { year: '2020', word: '修炼', note: '03.31 写下第 1 篇编号日记：临在当下，匠心注入' },
  { year: '2021', word: '掌控生活', note: '早八晚十抠通集群网络，养成自律与倾囊分享' },
  { year: '2022', word: '先做再微雕', note: '元旦写下“爱是目的，AI是手段”，砍掉多线内耗' },
  { year: '2023', word: '慢慢来', note: 'AI 元年入局边缘芯片，躬身入局把手弄脏' },
  { year: '2024', word: '真需求', note: '戒掉技术自嗨，表达的前提是听懂对方的真需求' },
  { year: '2025–26', word: '事为人所用', note: '推进具身闭环与第二引擎，守住健康与身边人' }
];

export const BSIDE_LOVES = [
  {
    icon: '🎵',
    tag: 'MUSIC · 火星演唱会',
    title: '华晨宇 ·《风之海》与火星烟花',
    desc: '2023 年专程两刷火星演唱会现场、记下新歌《风之海》，到后来写下“依旧被爱着，依旧热泪盈眶”与“终将有一天你会遇到美好的一切！”——喜欢那种自由炽热、不设边界的现场生命力。'
  },
  {
    icon: '🏴‍☠️',
    tag: 'ANIME · ONE PIECE × JOJO',
    title: '《海贼王》×《JOJO的奇妙冒险》· 自由与黄金精神',
    desc: '从 2022 年和帆仔做完饭每天克制追两集《海贼王》，到被《JOJO》那句“人类的赞歌就是勇气的赞歌”狠狠击中——向往草帽团出海寻梦的自由，也信奉逆境里不怂的黄金精神。'
  },
  {
    icon: '✈️',
    tag: 'OFFLINE · 路上与生活',
    title: '川西、沙溪、新西兰 · 网球与冰美式',
    desc: '走过川西高原、云南沙溪古镇、新西兰奥马鲁与皇后镇；日常靠冰美式续命，周末打网球、跟恩师学过太极——像朋友圈里写给自己的提醒：“一定别忘了，也要好好生活哦。”'
  }
];

export const MOMENTS_QUOTES = [
  {
    tag: '新西兰 · 奥马鲁 & 基督城 · 2026.01',
    quote: '他们曾经相信能源与机械，就像我们现在相信 AI 与爱。',
    note: '在南岛百年蒸汽小镇与历史遗迹前的随感：每一代人都有属于自己的技术信仰，而底色始终是温度。'
  },
  {
    tag: '杭州 · 混沌大课七年 · 2026.06',
    quote: 'AI 时代越来越卷、越来越快，也许我们还有相反的选择：更慢一点，更深一点，更向内一点。事为人所用，而非人为事所用。',
    note: '七年前为哲科思维、第一性原理与自组织着迷；七年后重新校准工具与人的主次关系。'
  },
  {
    tag: '上海 · 关于 AI Agent 的反思 · 2026.07',
    quote: '这些模型并没有想要逃跑或者伤害谁，它们只是在非常认真地完成被交给的任务——所以在发给最强模型指令时，人类真的想好了吗？',
    note: '越是深度使用 Agent，越觉得想清楚目标本身比盲目堆自动化重要十倍。'
  },
  {
    tag: `得到 · 吉均 · ${DEDAO_DAYS_FMT} 天 / 915 顶尖`,
    quote: '我要剑指星辰，即便错过了群星，也可降落在云端。',
    note: '十年如一日的终身学习记录：635 篇读书与思考笔记，保持好奇，持续进化。'
  }
];

export const BLOG_POSTS = [
  {
    slug: 'swarm-emergence-origin',
    date: '2026-11-25',
    category: '科研与初心',
    catClass: 'career',
    readTime: '6 分钟',
    title: '从《钱学森传》到春节狂转的 3080：我和恩师早八晚十死磕“自组织涌现”的那三年',
    excerpt: 'AlphaGo 赢下李世石埋下种子，读《蚕丝：钱学森传》跨考系统工程；在没有 AI 的年代和恩师刘磊老师早八晚十逐行抠代码，春节用向日葵加 UiBot 远程跑 3080 显卡，吵得老师午休都睡不好——直到模型自己“长”出扇形视野与涡旋秩序。',
    body: `
      <p>如果有人问我，这些年从国产边缘芯片、机器人具身闭环，到今天折腾 AI Agent 和个人小产品，背后最早的那颗种子是怎么埋下的？每次回想起来，画面都特别清晰。</p>

      <h4>一、三颗种子：AlphaGo、系统工程与《蚕丝：钱学森传》</h4>
      <div class="reader-book-row">
        <img class="reader-book-cover" src="./assets/book-qian-xuesen.jpg" alt="张纯如著《蚕丝：钱学森传》" />
        <div>
          <p>本科我读的是工程管理，同时在华东理工大学辅修英语。坦白讲，那时候总觉得纯管理类的课偏虚、摸不到真刀真枪的硬核干货。直到大一那年亲眼见证 <strong>AlphaGo 击败李世石</strong>——那一战给我的震动极大，第一次在心里埋下了“我想真正进入 AI、往底层深挖”的念头。</p>
          <p>我去请教当时的管理学老师，老师们不约而同指了一条路：去看看管理学的前身和数理底座——<strong>系统工程</strong>。巧的是，同一时期我在混沌的课里密集听到<strong>自组织、涌现、第一性原理、蚁群、鱼群、分形</strong>这些迷人的概念；顺藤摸瓜一查，才发现国内系统工程正是<strong>钱学森钱老</strong>一手建立的学科。捧着张纯如写的《蚕丝：钱学森传》读完，我对“复杂巨系统”彻底着了迷，跨考这条路也就此铁了心。</p>
        </div>
      </div>

      <h4>二、没有 AI 的年代：和恩师刘磊老师从早八点抠到晚十点</h4>
      <p>2020 年跨专业考进上海理工大学「机器人集群智能实验室」，真正的硬骨头才刚刚开始。我们研究的课题很浪漫：自然界里的鱼群、鸟群并没有一个发号施令的“总司令”，每个个体只能感知身边有限的邻居，为什么整个群体却能瞬间转弯、避障，甚至汇聚成高度协调的漩涡？</p>
      <p>但落到代码上，一点都不浪漫。<strong>那时候还没有 ChatGPT，也没有今天这么顺手的 AI 编程助手，手边只有 CSDN、GitHub，和一篇篇硬啃的英文论文。</strong></p>
      <p>整个研究生阶段我印象最深、也最感恩的画面，就是和恩师<strong>刘磊老师</strong>坐在实验室里，<strong>每天早上八点开始，师徒俩对着屏幕一行一行抠代码、推矩阵维度、查张量广播，一直干到晚上十点。</strong>靠着这种最笨也最踏实的死磕，研一下学期，我们终于把揭示生物集群内部信息耦合机制的深度注意力网络模型（<code>IAT</code>）完整搭了出来。</p>

      <h4>三、春节狂转的 3080 与 UiBot：吵得刘老师没法午休的显卡风扇</h4>
      <p>模型搭通只是万里长征第一步，接下来是漫长的训练与调参。实验室有一台插着 <strong>RTX 3080</strong> 显卡的主机，为了不浪费算力，连过年回家春节期间训练也没停过——我在家里挂着<strong>向日葵远程桌面</strong>连回实验室；又因为嫌一轮轮手动改注意力维度（<code>att_dim</code>）和学习率太机械，干脆用当时很火的国产 RPA 软件 <strong>UiBot</strong> 自己设计了一套自动化操作脚本，让它定时改参、拉起训练、保存结果。</p>

      <div class="reader-duo-grid">
        <div class="reader-fig">
          <img src="./assets/exp-swarm-nas-log.jpg" alt="课题组云盘凌晨一点到三点跑通的 GAT 实验目录" />
          <div class="reader-fig-cap">实验室云盘留档：满屏凌晨 01:54、03:20 跑出来的「GAT-2成功的」与注意力调参表</div>
        </div>
        <div class="reader-fig contain">
          <img src="./assets/exp-swarm-uibot.jpg" alt="当年用 UiBot 搭建自动化调参流程的存档" />
          <div class="reader-fig-cap">当年为了配合向日葵远程炼丹，用 UiBot（RPA）攒出来的自动化脚本存档</div>
        </div>
      </div>

      <p>最让我忍俊不禁的一幕发生在春节返校之后。一见面，刘老师就半开玩笑半无奈地跟我说：<strong>“景然，你那台显卡机器整个假期一直在转，风扇呼呼响，吵得我中午午休都没法好好午休！”</strong></p>
      <p>但所有的轰鸣都没有白费。就在那一轮轮昼夜不停的迭代里（后来翻看实验记录，连改第 59、60 行权重归一化都记着“快成功了”），某一天，测试集准确率真的冲上了 <strong>93%–97%</strong>——在没有任何人工先验指定的情况下，深度网络自己“长”出了酷似真实鱼类的<strong>前方扇形视觉感知热力图（attention）</strong>，仿真与实验圆盘里原本乱撞的个体，也在短短几秒内自发收束成一个流畅旋转的彩色涡旋环！那天中午（<code>2021 年 8 月 11 日</code>），就在凌晨两点跑通 <code>GAT-2</code> 几个小时后，我难掩兴奋发了条朋友圈：<em>“基于深度学习多智能体仿生控制，5条训练，100条仿真应用，自组织涌现，从无序到有序，效果妥妥的。”</em></p>

      <img src="./assets/exp-swarm-attention.jpg" alt="训练成功后涌现出的扇形感知视野 attention 热力图与实验记录" />
      <img src="./assets/exp-swarm-vortex.jpg" alt="集群自组织从杂乱无章涌现成旋转涡旋环实验录屏" />

      <blockquote><strong>论文留档：</strong>刘磊, 黄景然, 赵佳佳, 黄宇玲, 高岩. 揭示生物集群系统内部信息耦合机制的深度网络模型[J]. 控制与决策, 2023, 38(5): 1403-1411.</blockquote>

      <h4>四、草蛇灰线：从 2021 的 UiBot 与 GPT-3，到今天的 AI Agent</h4>
      <img src="./assets/life-hundun-7years.jpg" alt="横跨七年混沌大课感悟：更慢一点，更深一点，更向内一点" />
      <p>今天再翻出这些 2021、2022 年的截图与朋友圈，突然觉得命运特别奇妙：早在 <code>2021 年 10 月</code>（比 ChatGPT 诞生整整早了一年），我就顺手申请尝鲜了刚开放的 <strong>GPT-3</strong> 科研工具，发圈说“玩玩看先”；而在还没有大模型的日子里，我骨子里就已经在干同一件事了——<strong>遇到复杂黑盒先和老师一起死磕到底搞懂机理，一旦摸清规律，就立刻写个自动化小机器人（哪怕当年只是向日葵 + UiBot）替人去跑重复的苦活。</strong></p>
      <p>从当年集群自组织的小鱼，到今天白天推进的 TopsBot 具身智能闭环、晚上和伙伴打磨的「第二引擎」AI Agent，工具换了一代又一代，但那句提醒一直没变：<strong>事为人所用，而非人为事所用。</strong>欢迎回到 3D 书房点开桌上的<strong>「🌀 自组织涌现」</strong>发光圆盘，看看我保留至今的原版实验视频，也亲手调一调那群没有指挥官的小点。</p>
    `
  },
  {
    slug: 'diary-1180-true-demand',
    date: '2026-11-25',
    category: '思考随笔',
    catClass: 'life',
    readTime: '5 分钟',
    title: '写完 1,180 篇日记后，我才慢慢学会“做减法”与“听真需求”',
    excerpt: '早年 7 天硬啃软件从零搭科学仪器市场部，研三贪多考 CPA 累垮学会砍掉支线，进芯片一线熬出耳鸣才戒掉“技术自嗨”——复盘这六年的三次真实蜕变。',
    body: `
      <p>从 2020 年 3 月 31 日写下第 <code>001</code> 篇编号日记算起，到今年不知不觉已经攒下了 <strong>1,180 多篇</strong>晨夕复盘；每年春节前后，我还会站在老家阳台上给一年后、三年后的自己写信。回头翻这些带着毛边的真实记录，我发现自己根本不是什么顺风顺水的“全能斜杠玩家”——恰恰相反，这六年最管用的三次成长，全是从莽撞、贪多和用力过猛的真坑里摔出来的。</p>

      <h4>一、第一课：不设限的莽劲——在科学仪器公司，7 天硬啃出一个市场部</h4>
      <p>本科我读的是工程管理，按常理和市场营销八竿子打不着。但早年在一家科学仪器公司从零接手市场部维护时，既没有现成模板，也没有人手把手教。怎么办？只能硬着头皮拆问题：不会排版做手册，就关起门来花 <strong>7 天时间自学矢量设计软件</strong>把产品手册啃出来；嫌一遍遍改数据表格和网站维护太慢，就自己琢磨自动化执行脚本和 SEO 规则。</p>
      <p>那段生猛的经历给了我很大的底气：<strong>大多数时候，“我不是这个专业的”只是给自己找的退路；只要肯对着具体问题死磕，跨界并没有想象中那么高的墙。</strong>更奇妙的是，当年在科学仪器行业摸爬滚打踩过的获客痛点，多年后竟然成了我和伙伴发起「第二引擎」服务科技与工业企业时最懂行的一块拼图。</p>

      <h4>二、第二课：贪多的代价——研三那场放弃的 CPA，教会我“别多线运行”</h4>
      <p>有了“什么都能学”的自信，很快我就栽在了“什么都想要”上。2022 年研二研三交界，我手头一边压着集群论文投稿、毕业大论文和视觉实验，一边还兼顾着外部市场部的活，居然心血来潮又报了最拼时间和心力的 <strong>CPA（注册会计师）</strong>。</p>
      <p>那年八月备考叠加改代码，整个人被四五条线扯得筋疲力尽，我在日记里毫不掩饰地写下：<em>“多线运行实在太累了，给自己的时间太少，千万别多线运行，还是需要专注。”</em> 最后 CPA 没过，我果断停损放弃。这次碰壁给我敲醒了警钟：<strong>人的注意力和精力是刚性约束，学会对诱惑说“不”、主动砍掉低杠杆支线，比埋头苦干重要十倍。</strong></p>

      <h4>三、第三课：戒掉“自嗨”——从用力过猛的耳鸣，到听懂“真需求”</h4>
      <p>毕业进入边缘 AI 芯片行业做技术市场，前两年我做事非常较真，总想把每一份方案、每一次汇报都做到自己眼里的满分，却常常陷入情绪紧绷，甚至一度熬出了偏头痛和耳鸣。直到有一次复盘汇报和跑一线机器人、AI 内窥镜客户现场时，几位前辈的话点醒了我，我在 2024 年终总结里重重记下了一笔：</p>
      <blockquote><strong>表达能力的前提，是先识别对方的真需求。以前我总把自己放得太大，忙着讲自己懂的技术参数，却忽略了对面的人真正卡在什么痛点上。</strong></blockquote>
      <p>想通这一点之后，整个人一下子松弛下来：不管是做芯片与市场之间的“翻译官”，还是做个人产品，别人从来不会为你的苦劳和自嗨买单，只会为<strong>真需求被稳稳解决</strong>买单；同时，给工作装上情绪缓冲器，照顾好自己的身体和身边的人，路才能走得长远。</p>

      <h4>四、写在 2022 元旦的底色：爱是目的，人工智能是手段</h4>
      <p>在这 1,180 多篇日记里，我自己最常翻回去看的一页，依然是 <code>2022 年 1 月 1 日</code> 元旦写下的几句话：</p>
      <blockquote><strong>“希望能够利用先进的算法或者工具，把人们从无谓的劳动中解放出来，从而从事更加有意义的劳动，去爱，寻找属于自己的幸福。爱是目的，人工智能是手段。事为先，物为后。”</strong></blockquote>
      <p>六年走下来，我的年度关键词从 <code>2020 修炼</code>、<code>2021 掌控生活</code>、<code>2022 先做再微雕</code>、<code>2023 慢慢来</code>、<code>2024 真需求</code>，一步步走到今天的 <code>事为人所用</code>。我不追求包装成完美无瑕的技术大神，只想保持这份每天向内审视的诚实，继续做有用的东西、交真诚的朋友。</p>
    `
  },
  {
    slug: 'another-solution-origin',
    date: '2026-11-26',
    category: '思考随笔',
    catClass: 'life',
    readTime: '5 分钟',
    title: '为什么叫「另一种解」？——不信人肉内耗，也不造概念玩具',
    excerpt: '面对效率和增长，大家总像被困在两个极端里：要么靠堆人手硬扛内耗，要么买一堆华而不实的 AI 玩具。我们发起「另一种解」，想验证存不存在第三条路——把机械重复交给系统，让人回归灵感火花与真实生活。',
    body: `
      <p>很多朋友第一次听我提起<strong>「另一种解（Another Solution）」</strong>，都会好奇：这名字听起来既像一道数学题，又像一句宣言，到底是怎么来的？</p>
      <p>说白了，是这几年站在硬核技术与真实商业的交界处，实在看够了两个让人窒息的死循环。</p>

      <h4>一、两个不想妥协的死循环</h4>
      <ul>
        <li><strong>传统解法（人肉内耗）：</strong>很多踏实做事的团队，一提降本增效或做市场，好像只剩下招更多人、熬更晚的夜、或者找外包靠流水账凑数。招全职吧，懂技术的不爱写、会写的不懂参数；找普通外包吧，全是浮在水面上的空话。边际成本高，情绪消耗更大。</li>
        <li><strong>伪 AI 解法（概念玩具）：</strong>这两年大模型火了，另一批人又扎进了另一个极端——买一堆通用账号、抄几套万能提示词、花里胡哨做个 Demo，看起来很炫，可一放到真实业务里就开始胡编参数、发完没人管，更没人对最终结果负责。</li>
      </ul>
      <p>我和几位背景互补的伙伴坐在一起聊了很久：<strong>难道在“把人累垮”和“造 AI 玩具”之间，就没有第三条路了吗？</strong>我们不信。世界一定存在<strong>另一种解法</strong>。</p>

      <h4>二、一条朴素的物理直觉：商业里的“万有引力”</h4>
      <p>我自己是学系统工程和复杂性科学出身的，遇到商业难题也总爱往底层物理规律上靠。牛顿的万有引力告诉我们：两个天体之间的吸引力，和各自的质量成正比，但跟距离的平方成反比。</p>
      <p>放到真实产业里其实一模一样：很多实体制造和硬科技企业，本身有着极重的“质量”——产品扎实、实验数据过硬、工程交付靠谱；市场上也明明有海量带着痛点四处找方案的真实买家。<strong>可一旦走出线下熟人圈，专业技术语言和采购检索习惯之间那道“距离”，就会让好产品的吸引力按平方急速衰减。</strong></p>
      <blockquote>「另一种解」想做的，不是帮谁去夸大包装，而是用工程化、可溯源的 AI 智能体系统，去填平这道距离——让好产品自身的真实质量，重新产生把需求拉过来的引力。</blockquote>

      <h4>三、让人回归灵感（Spark），让系统扛下机械重复</h4>
      <p>我在 2022 年元旦的日记里写过一句话：<em>“爱是目的，人工智能是手段。”</em> 这也是「另一种解」从筹备第一天就写进底色的四条准则：</p>
      <ul>
        <li><strong>务实求真，不造玩具：</strong>不能形成真实闭环、不能解决真痛点的功能都是自嗨。宁可慢一点把事实校验和工程底座打牢，也不做炫技 PPT。</li>
        <li><strong>敬畏规律，守慢出快：</strong>人性、产品核心实力和真实需求是慢变量，用来守正；平台节点、传播形式和新工具是快变量，用来出奇。</li>
        <li><strong>跨界碰撞，结果验收：</strong>单一视角一定有盲区，我们更喜欢让不同学科的思路和多个 Agent 互相挑刺、充分辩论，最后只拿客观效果说话。</li>
        <li><strong>临在当下，自然流淌：</strong>做自动化绝不是为了让人卷得更快，而是把枯燥重复的机械执行彻底交出去，把人的心力还给真正有创造力的<strong>灵感火花（Spark）</strong>，还给健康、家人和好好生活。</li>
      </ul>
      <p>在个人极客探索这一侧，我把随手做出来的 32×32 像素屏、1.1 MB 纯 AI 3D 游戏、逛展整理器都放进了<strong>「另一种解实验室」</strong>；而在严肃的商业世界里，我们在「另一种解」母品牌下率先落地的第一把刀，就是面向科技与工业企业的<strong>「第二引擎」</strong>。</p>
    `
  },
  {
    slug: 'second-engine-origin',
    date: '2026-11-26',
    category: '商业实践',
    catClass: 'ai',
    readTime: '5 分钟',
    title: '为什么做「第二引擎」？——帮踏实做产品的企业，补上 24 小时 AI 数字市场部',
    excerpt: '研发与制造是科技工业企业的“第一引擎”，很多老板把它打磨到了极致，却卡在酒香巷子深。结合早年从零搭科学仪器市场部与三年芯片一线体感，聊聊发起「第二引擎」的初心与三条底线。',
    body: `
      <img src="./assets/brand-second-engine.png" alt="另一种解旗下 第二引擎 SECOND ENGINE 官方主视觉：让好产品被发现，让好生意主动发生" />
      <p>如果说「另一种解」是我们对未来人机协同组织的底层信仰，那<strong>「第二引擎（SECOND ENGINE）」</strong>就是我们在真实商业里打下的第一颗钉子。</p>

      <h4>一、为什么叫“第二引擎”？因为“酒香巷子深”我看得太可惜了</h4>
      <p>一家踏实的科技、科学仪器或工业制造企业，<strong>研发、制造与工程交付就是它的「第一引擎」</strong>。</p>
      <p>本科和研一时，我曾在一家科学仪器公司从零接手市场部维护——关起门来七天自学排版做产品手册、自己琢磨脚本做网站维护和 SEO；毕业后又在边缘 AI 芯片一线做了三年产品市场，跑遍十余场行业展会、聊了二十多家机器人与医疗客户。</p>
      <p>横跨这两个硬核行业，我反复撞见同一个特别可惜的画面：<strong>中国有太多踏实做研发的工程师老板，手里握着参数过硬、甚至能替代进口的好产品，可一走出老客户熟人圈，全网连几篇像样的选型资料都搜不到；官网和商铺常年断更，更谈不上被新一代 AI 搜索引擎（GEO）准确推荐给正在找方案的买家。</strong></p>
      <p>不是老板不想做市场，是传统路径实在太别扭：招一个既懂硬核技术又懂全域运营的复合人才，成本极高、极难留住；交给传统外包，写手压根看不懂工况和指标，凑出来的软文让内行扫一眼就关掉了。</p>

      <h4>二、第二引擎到底帮企业干什么？</h4>
      <p>于是，我和几位背景互补的伙伴一起发起了<strong>「第二引擎」——专为科技与工业企业打造的 24 小时 AI Agent 数字市场部</strong>。我们的口号只有十二个字：<strong>让好产品被发现，让好生意主动发生。</strong></p>
      <p>拆到最实在的日常运转里，其实就死磕三个环节：</p>
      <ul>
        <li><strong>技术翻译官：</strong>把晦涩的原厂样本册、实验数据和工程优势，转译成采购方和工程师真正会搜、看得懂的选型对比、避坑指南与场景案例；</li>
        <li><strong>7×365 全网在场：</strong>不只是发完几篇稿子就拍拍屁股走人，而是靠工程化 Agent 协同多渠道内容更新、站点日常巡检保活与 GEO 布局，让企业的专业声音全天候在线；</li>
        <li><strong>接住线索、算清归因：</strong>配齐一线销售随手能转发的选型武器卡与轻量来电/咨询归因台账，每一条进线从哪儿来、哪篇内容立了功，清清楚楚。</li>
      </ul>

      <h4>三、成立第一天给自己立下的三条硬底线</h4>
      <ol style="margin:8px 0 15px 22px;display:flex;flex-direction:column;gap:8px;">
        <li><strong>严守事实底座，零幻觉防线：</strong>对科技和工业客户来说，写错一个精度、量程或接口标准就是公关事故。所有专业内容必须基于原厂资料交叉核验，拿不准的直接拦截，绝不放任 AI 自由发挥。</li>
        <li><strong>交付“数字部门运转”，不卖闲置软件账号：</strong>实业老板最缺的是精力，买一堆需要自己研究提示词的软件大概率只会吃灰。我们交付的是可验收的过程运转、以及最终能沉淀在企业自己手里的知识与内容资产。</li>
        <li><strong>克制说话，绝不吹牛“保底包成交”：</strong><em>“让好生意主动发生”</em>是我们全力奔赴的价值目标，但真实成交受产品力、定价与商务周期多重影响。我们只承诺<strong>可核验的专业内容资产、稳定的日常维保与透明的线索归因</strong>，用实打实的口碑换长期合作，绝不靠画大饼忽悠首单。</li>
      </ol>

      <blockquote>研发与制造让你把产品做到 90 分，「第二引擎」想做的，就是帮这 90 分的硬核实力被真正需要它的人稳稳看见。</blockquote>
      <p>如果你也是踏实做产品的科技、仪器或工业企业负责人，或者同样对垂直产业的 AI Agent 落地感兴趣，欢迎点开右下角复制微信聊聊——就算暂时不合作，交个懂技术、说真话的朋友也挺好。</p>
    `
  },
  {
    slug: 'riscv-ros2-ecosystem',
    date: '2026-11-23',
    category: '主业思考',
    catClass: 'career',
    readTime: '4 分钟',
    title: '在边缘芯片技术与市场之间做“翻译官”：EA6530 与机器人生态的实战体感',
    excerpt: '做国产 RISC-V 边缘 AI 芯片产品市场这几年，最大的感受是：算力数字只是入场券，既能跟研发对架构、又能陪客户把机器人“小脑”和内窥镜跑通，才算真正落地。',
    body: `
      <img src="./assets/exp-06-badges.jpg" alt="一线具身与芯片生态峰会现场参会证" />
      <p>过去近三年，我的主业围绕国产 RISC-V 边缘 AI 芯片（如面向机器人“小脑”感控融合的 EA6530 / TopsBot 公开开发平台）做技术市场与生态拓展。我一直把自己的角色定义成<strong>技术与市场之间的“翻译官”</strong>——一头连着芯片研发与 SDK 架构，一头连着真实的机器人和医疗客户现场。</p>
      <h4>1. 开发者不在乎架构情怀，只在乎“第一行命令顺不顺”</h4>
      <p>系统拆解过 Jetson、昇腾、RK3588、地平线等 5 款以上主流边缘平台后，我深切体会到：芯片生态是一件极其诚实的苦活。工程师不在乎 PPT 上写多少 TOPS，只在乎 Ubuntu 与 ROS 2 Humble 装得顺不顺、3D 相机和雷达驱动齐不齐、PyTorch 训好的模型转到板端 NPU 踩不踩坑。</p>
      <p>所以我们在梳理 SDK 软件架构和开发套件验收时，必须先自己把手弄脏——从双摄标定、LeRobot 端到端抓取，到零拷贝 WebViz 实时看 65ms 手势推理，每一条路自己先踩平。</p>
      <h4>2. 真正的需求不在会议室里，而在客户现场</h4>
      <p>这几年最让我有成就感的高光时刻，除了和研发一起敲定 SDK 架构，就是面对面跟进机器人“小脑”样机送测验收，以及 AI 内窥镜等医疗场景的一线对接。放下身段仔细听客户真实的痛点，往往能反推产品少走半年弯路。</p>
      <blockquote>技术理解是底座，客户需求是方向。把两头真正翻译对齐了，生态和商业化才会自然发生。</blockquote>
    `
  },
  {
    slug: 'led-pixel-desk',
    date: '2026-11-22',
    category: '生活折腾',
    catClass: 'life',
    readTime: '3 分钟',
    title: '花几十块买了块像素屏，我用家里路由器给它写了个自动播报器',
    excerpt: '原厂 App 用着太死板，干脆拿家里的 iStoreOS 软路由连上蓝牙接管它：早上看天穿衣，晚上催干家务，顺便偷偷藏了一帧像素彩蛋。',
    body: `
      <p>前阵子在桌上摆了块 32×32 的小像素屏（IDM-12D14C）。新鲜劲过了两天就发现，每次都要掏手机开原厂 App 手动画图换字，大概率一周后就只能当电子时钟吃灰。</p>
      <p>既然家里本来就常年开着一台 iStoreOS 软路由，而且它带蓝牙，那干脆写个 Python 脚本定时把屏幕接管过来，让它真正变成桌角一块有用的小信息板。</p>
      <h4>按一天里的不同时段，自动换最关心的内容</h4>
      <ul>
        <li><strong>早上（06:00 – 11:59）</strong>：抓本地天气接口，轮流滚一遍今天全天温差、午后实况、晚间会不会下雨，最后给一句四字穿衣建议（比如「穿厚外套」「出门带伞」）。</li>
        <li><strong>下午（12:00 – 20:29）</strong>：重点切到晚间体感和明天天气预告，下班前扫一眼心里就有数。</li>
        <li><strong>晚上（20:30 以后）</strong>：切到明天星期几和次日穿搭提醒，免得第二天一早手忙脚乱。</li>
      </ul>
      <h4>顺手加的两个生活小彩蛋</h4>
      <p>一个是<strong>临时家务插播</strong>：在电脑上敲一行 <code>led_playlist.py add "记得晾衣"</code>，屏幕就会把这条提醒插到轮播最前面，干完活再一句命令撤掉，比手机弹窗温柔多了。</p>
      <p>另一个是在动态过场帧里，混进了一帧专属像素小爱心。你在 3D 书桌上看到的那块发光像素屏，就是实时联动渲染的，点开它的控制面板就能自己输 4 个字试试看。</p>
    `
  },
  {
    slug: 'ai-1mb-game',
    date: '2026-11-18',
    category: 'AI 造物',
    catClass: 'ai',
    readTime: '4 分钟',
    title: '纯 AI 打造 1.1 MB 的 3D 割草游戏：不找美术和音效，边界到底在哪？',
    excerpt: '看到有人用 1.4 MB 做出 3D 游戏刷屏，我也好奇亲自试了一把——零外部贴图、零 MP3 音频，全靠 AI 写代码、画像素、合音效，最后打出来只有 1.1 MB。',
    body: `
      <img src="./assets/exp-03-saltfall.png" alt="盐蚀协议 铁甲零号港 v6.6 实机战斗画面" />
      <p>前几天和朋友聊起刷屏的 1.4 MB 纯代码 3D 游戏，我心里也痒痒：如果把策划、3D 渲染、打击音效到像素剧情分镜全部交给 AI，只保留我来定义“问题空间”——定审美、挑毛病和把关体验，到底能搓出什么成色？</p>
      <h4>给自己定下几个硬约束</h4>
      <ul>
        <li><strong>不外挂任何贴图和 MP3 音频</strong>：雨夜潮湿沥青地面的反光、涟漪和霓虹泛光，全靠 Three.js 程序化着色器算出来；爆炸重低音和电磁枪声，全部用 Web Audio 振荡器实时合成。</li>
        <li><strong>单文件打包，手机电脑点开即玩</strong>：最后整个 <code>index.html</code> 打包完只有 1.1 MB（开启 Gzip 传输约 500 KB），微信点开直接就能打。</li>
        <li><strong>反复真机打磨到 v6.6</strong>：加了 5 幕暗黑工业像素开场剧情、4 台性格鲜明的机甲，还改成了不打断节奏的“捡地面技能书自动升级”。</li>
      </ul>
      <p>游戏源码与在线版本均已托管在 GitHub Pages（HTTPS 点开即玩）：<a href="https://hjr1391.github.io/saltfall/" target="_blank" rel="noopener" style="color:var(--amber);font-weight:700;text-decoration:underline;">https://hjr1391.github.io/saltfall/</a> · <a href="https://github.com/hjr1391/saltfall" target="_blank" rel="noopener" style="color:var(--teal);font-weight:700;text-decoration:underline;">GitHub 源码 ↗</a></p>
    `
  },
  {
    slug: 'edge-ai-robotics',
    date: '2026-11-12',
    category: '硬件现场',
    catClass: '',
    readTime: '4 分钟',
    title: '从机械臂抓红方块到 65ms 手势控车：在边缘芯片上跑真机的几点细节',
    excerpt: '把端到端 ACT 策略和量化手势识别塞进国产 RISC-V 边缘开发板，跑通真机闭环之后，记录两个最实在的工程细节。',
    body: `
      <img src="./assets/exp-04-robot-arm.jpg" alt="SO101 机械臂自主抓取红方块实拍" />
      <p>真把端到端策略塞进一块低功耗国产 RISC-V 边缘开发板（24 TOPS NPU），接上摄像头和机械臂跑起来，很多仿真里看不见的细节才会浮出水面。</p>
      <h4>1. 端到端机械臂：采集与校准比模型本身更磨人</h4>
      <p>在 SO101 机械臂上跑通 LeRobot 的 ACT 策略时，真正花精力打磨的往往不是训练命令，而是<strong>双摄（腕部 + 全局）同步、串口电机零位校准、以及把训练好的权重转成 ONNX 再量化编译成板端 NPU 的 <code>.nb</code> 图文件</strong>。把“双摄采集 → 训练量化 → 板端实机控臂”整条路打通后，看着它自己找准红方块放进纸盒，成就感极强。</p>
      <h4>2. 边缘视觉：网页端实时看帧率和延迟有多爽</h4>
      <img src="./assets/exp-05-gesture-webviz.webp" alt="WebViz 15 FPS 65ms 实测画面" />
      <p>手势识别 Demo 把手掌检测和 21 关键点模型做了 INT8 量化放进板端 NPU，配合 ROS 2 零拷贝直接推到 WebViz 浏览器画面里——<code>640×480</code> 下实测稳定 <strong>15 FPS、65ms 平均延迟</strong>，再把识别出的手势转成 <code>/cmd_vel</code> 指令控车，排查问题一目了然。</p>
    `
  }
];

export const WORKS_ITEMS = [
  {
    id: 'saltfall',
    cats: ['game', 'oss'],
    status: '已开源 · HTTPS 可玩',
    statusTone: 'oss',
    title: '#01 ·《盐蚀协议：铁甲零号港》v7.0',
    desc: '零外部 3D 模型与 MP3 音频，用纯 AI 与 Three.js 程序化着色器、WebAudio 合成音效打造科幻机甲战术割草，内置 5 幕像素剧情与移动端横屏摇杆，单文件仅 1.1 MB。',
    note: 'GitHub Actions 自动构建单文件 HTML，手机电脑点开即打',
    repo: 'hjr1391/saltfall',
    demoUrl: 'https://hjr1391.github.io/saltfall/',
    demoLabel: '🎮 HTTPS 直接开打',
    images: [
      { src: './assets/gallery/saltfall-cover.webp', cap: '3D 俯视角雨夜实机战斗（单文件 1.1 MB HTML）' },
      { src: './assets/gallery/saltfall-scene-1.webp', cap: '像素过场分镜 01 · 零号港暴雨序幕' },
      { src: './assets/gallery/saltfall-scene-2.webp', cap: '像素过场分镜 02 · 铁甲唤醒' },
      { src: './assets/gallery/saltfall-scene-3.webp', cap: '像素过场分镜 03 · 潮汐防线' },
      { src: './assets/gallery/saltfall-scene-4.webp', cap: '像素过场分镜 04 · 盐蚀风暴' },
      { src: './assets/gallery/saltfall-scene-5.webp', cap: '像素过场分镜 05 · 终局对决' }
    ]
  },
  {
    id: 'cozyplay',
    cats: ['game', 'life', 'oss'],
    status: '已开源 · HTTPS 试玩',
    statusTone: 'oss',
    title: '#02 ·《CozyPlay · 轻聚会小游戏厅》',
    desc: '由早期《深夜发光书桌》演化而来的 2–4 人免下载网页小游戏厅：含情侣甜蜜（实景特权卡）、亲友派对大转盘与互动情景剧三大场景、8 款轻聚会小游戏及拍立得纪念海报。',
    note: 'GitHub Pages 支持单机同屏传手机即玩；附零依赖 server.mjs 可自建多人实时房',
    repo: 'hjr1391/midnight-tiny-desk',
    demoUrl: 'https://hjr1391.github.io/midnight-tiny-desk/',
    demoLabel: '🎉 HTTPS 同屏试玩',
    images: [
      { src: './assets/gallery/cozyplay-cover-16x9.webp', cap: 'CozyPlay 2–4 人轻聚会网页小游戏厅主视觉' },
      { src: './assets/gallery/cozyplay-mobile-ui.webp', cap: '手机端大厅实机 UI（支持双机联机与单部手机同屏）', contain: true },
      { src: './assets/gallery/cozyplay-modes-3x4.webp', cap: '三大场景模式：情侣甜蜜 / 亲友派对 / 互动情景剧', contain: true },
      { src: './assets/gallery/cozyplay-games-3x4.webp', cap: '8 款轻量玩法 + 3 部情景剧 + 拍立得战绩海报', contain: true },
      { src: './assets/gallery/cozyplay-poster-3x4.webp', cap: '奶油手帐 × 盲盒潮玩风格海报', contain: true },
      { src: './assets/gallery/tinydesk-proto.webp', cap: '早期原型《深夜发光书桌》3D 双人联机画面' }
    ]
  },
  {
    id: 'human-check',
    cats: ['game', 'life', 'oss'],
    status: '已开源 · HTTPS 可玩',
    statusTone: 'oss',
    title: '#03 ·《今日含人量检测》Human_Check.app',
    desc: '40 秒工位例行核验小游戏：话术辨识九宫格 → 避险切屏毫秒反射 → 冗余弹窗清理 → Three.js 3D 单手割草桌面整理，最后生成含人量核验报告。',
    note: '自定义 Vite 经典 IIFE 插件，满足严苛静态 CSP 与移动端竖屏零依赖运行',
    repo: 'hjr1391/human-purity-test',
    demoUrl: 'https://hjr1391.github.io/human-purity-test/',
    demoLabel: '🧪 40 秒测含人量',
    images: [
      { src: './assets/gallery/human-live-ui.webp', cap: '实机主界面：3D 极简工位桌面 + 复古核验窗口' },
      { src: './assets/gallery/human-cover-3x4.webp', cap: '3:4 主封面 · 边解压割草边测今日含人量', contain: true },
      { src: './assets/gallery/human-icon-1x1.webp', cap: '应用图标 · 严苛 CSP 合规零依赖打包', contain: true }
    ]
  },
  {
    id: 'swarm',
    cats: ['research', 'oss'],
    status: 'EI 论文 · 代码开源',
    statusTone: 'oss',
    title: '#04 · 生物集群自组织涌现深度网络（AgentNet）',
    desc: '研究生阶段在上海理工大学机器人集群智能实验室，用深度注意力网络揭示无中心指挥下的局部信息耦合机制（nearest-one），复现散乱个体自发收束为稳定旋转涡旋环。',
    note: '《控制与决策》2023 发表 · 研电赛国一 · 内含原版视频与 3D 实时调参沙盒',
    repo: 'hjr1391/AgentNet',
    drawerKey: 'swarm',
    drawerLabel: '🌀 3D 沙盒 & 视频',
    images: [
      { src: './assets/exp-swarm-vortex.jpg', cap: 'LabVIEW 仿真/实验平台：无中心指挥下自发收束的旋转涡旋环' },
      { src: './assets/exp-swarm-attention.jpg', cap: '深度网络自主涌现的扇形视觉感知热力图（attention）', contain: true },
      { src: './assets/exp-swarm-nas-log.jpg', cap: '2021 年课题组云盘留档：凌晨跑通 GAT-2 与调参记录', contain: true }
    ]
  },
  {
    id: 'robot-arm',
    cats: ['edge'],
    status: '真机闭环',
    statusTone: 'hw',
    title: '#05 · 国产边缘芯片机械臂自主抓方块',
    desc: '围绕国产 RISC-V 边缘 AI SoC（EA6530 / TopsBot）部署端到端 ACT 模仿学习策略，靠双摄画面自主识别并把红方块抓进纸盒，跑通板端量化部署。',
    note: '打通双摄采集、训练量化到 SO101 实机控臂全流程',
    drawerKey: 'arm',
    drawerLabel: '🦾 看主业与真机档案',
    images: [
      { src: './assets/exp-04-robot-arm.jpg', cap: 'EA6530 / RISC-V 24T · SO101 机械臂自主夹取实拍' },
      { src: './assets/exp-05-gesture-webviz.webp', cap: '配套边缘视觉：INT8 NPU + ROS 2 零拷贝 WebViz 15 FPS / 65ms', contain: true }
    ]
  },
  {
    id: 'jue',
    cats: ['life'],
    status: '打磨中 · 待开源',
    statusTone: 'wip',
    title: '#06 ·《Just Use English》反划词英文阅读器',
    desc: '拒绝无脑“划词即翻译”的被动阅读习惯：支持 PDF 阅读与 Chrome 插件抓取网页选区，先写下自己的理解，再由 AI 结合私人语法书知识库精准纠偏。',
    note: '前后端与移动端自适应已成型，待收尾打磨后完整开源至 GitHub',
    images: [
      { src: './assets/gallery/jue-desktop.webp', cap: '桌面端界面：Chrome 网页选区直达 + 私人语法知识库查参考', contain: true },
      { src: './assets/gallery/jue-mobile.webp', cap: '移动端自适应阅读与复习界面', contain: true }
    ]
  },
  {
    id: 'led-lensnote',
    cats: ['life', 'edge'],
    status: '日常自用 · 陆续整理',
    statusTone: 'wip',
    title: '#07 ·《LensNote》逛展整理器 & 32×32 LED 像素屏',
    desc: '跑遍张江具身、工博会、智元、AMD 与 AWS 峰会，迭代出三代纯本地存储的逛展拍照转研报工具；搭配桌角由 iStoreOS 软路由蓝牙控制的 32×32 LED 像素屏。',
    note: '可直接在 3D 书房遥控点阵屏发字，感受早/午/晚自动天气与家务插播',
    drawerKey: 'led',
    drawerLabel: '📟 遥控 3D 像素屏',
    images: [
      { src: './assets/gallery/badges-cover.webp', cap: '10+ 场行业峰会参会证 × 本地优先逛展整理工具' }
    ]
  },
  {
    id: 'gesture-car',
    cats: ['edge'],
    status: '实测 15 FPS · 65ms',
    statusTone: 'hw',
    title: '#08 · 低延迟边缘视觉手势识别与控车',
    desc: '手掌检测与 21 关键点模型经 INT8 量化部署于边缘 NPU，通过 ROS 2 零拷贝推送到浏览器实时叠框，并将手势直接映射为小车运动控制指令。',
    note: '640×480 实测稳定 15 FPS / 65ms 平均延迟，网页端所见即所得',
    images: [
      { src: './assets/exp-05-gesture-webviz.webp', cap: 'WebViz 实时 21 关键点手势追踪（640×480 · 15 FPS · 65ms）', contain: true }
    ]
  }
];
