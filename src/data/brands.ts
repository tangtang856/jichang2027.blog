export type BillingCycle = '月付' | '季付' | '年付' | '一次性';

export interface BrandPlan {
  planName: string;
  priceRmb: string;
  billingCycle: BillingCycle;
  trafficDisplay: string;
  line: string;
  diffNote?: string;
}

export interface BrandSpecItem {
  label: string;
  value: string;
}

export interface BrandUseCase {
  scene: string;
  level: '强烈推荐' | '表现均衡' | '轻量适用' | '按需备选';
  detail: string;
}

export interface BrandFaq {
  question: string;
  answer: string;
}

export interface BrandRecord {
  slug: string;
  name: string;
  englishName?: string;
  initial: string;
  logoUrl?: string;
  lineSummary: string;
  summary: string;
  tags: string[];
  affUrl: string;
  plans: BrandPlan[];
  // Professional editorial profile
  positioning: string;
  overview: string[];
  highlights: string[];
  specs: BrandSpecItem[];
  architectureAnalysis: string;
  useCases: BrandUseCase[];
  planAdvice: string;
  pros: string[];
  cons: string[];
  faqs: BrandFaq[];
  relatedSlugs: string[];
  // Internal reference metadata (not rendered on visitor-facing pages)
  _source: string;
  _checkedAt: string;
}

export const BRANDS: BrandRecord[] = [
  {
    slug: 'breezenet',
    name: '微风网络',
    englishName: 'Breezenet',
    initial: '微',
    logoUrl: '/images/logos/breezenet.jpg',
    lineSummary: 'IEPL / IPLC',
    summary: '入门价格亲民且流量配额充沛，适合新手入门、日常高清流媒体与 AI 工具使用。',
    tags: ['性价比机场', 'IEPL/IPLC', '大流量'],
    affUrl: 'https://edp01.breezenetaff.com/#/?code=h4GlIXwC',
    plans: [
      {
        planName: '入门月付套餐',
        priceRmb: '¥8',
        billingCycle: '月付',
        trafficDisplay: '200 GB/月',
        line: 'IEPL / IPLC',
        diffNote: '公开页面标注起步价 ¥8/月起，不同档位与优惠券折后价格存在差异',
      },
    ],
    positioning: '高性价比大流量 IEPL / IPLC 入门主力',
    overview: [
      '微风网络（Breezenet）在 10 元以内的入门价格带中表现非常突出：公开起步价 ¥8/月即可获得 200 GB/月流量，折算每 100 GB 成本仅约 ¥4，同时在架构标注上引入了 IEPL / IPLC 专线通道，兼顾了预算门槛与基础传输品质。',
      '对于刚接触机场订阅的新手、在校学生，以及日常需要同时兼顾 YouTube 1080P/4K 播放、学术资料检索与主流 AI 对话工具的个人用户而言，微风网络既不会带来过高的月度支出，又能提供远超轻量套餐的流量冗余，避免月底频繁精打细算。',
    ],
    highlights: [
      '单位流量成本极低：¥8 起步配 200 GB/月，在同价位带具备明显的流量配额优势。',
      'IEPL / IPLC 专线架构：相较纯公网直连或普通单线中转，跨网丢包与晚高峰拥塞缓解更到位。',
      '流媒体与 AI 兼顾：充沛的月流量适合高频观看高清视频、查文献及配合 ChatGPT/Claude 等工具使用。',
      '低门槛试错友好：月付起步不到一杯奶茶的价格，适合先单月实测再决定是否长期续费。',
    ],
    specs: [
      { label: '核心定位', value: '性价比入门 / 大流量日常主力' },
      { label: '线路架构', value: 'IEPL / IPLC 专线通道' },
      { label: '起步资费', value: '¥8 / 月（200 GB/月，约 ¥4/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、Sing-box、V2rayN' },
      { label: '推荐人群', value: '新手入门、学生党、高频视频与 AI 轻中度用户' },
      { label: '建议策略', value: '先买 1 个月测试本地宽带晚高峰表现，稳定后再考虑季付' },
    ],
    architectureAnalysis:
      '微风网络采用 IEPL（国际以太网专线）与 IPLC（国际私有租用线路）混合承载思路。专线链路通过内网穿透跨境边界，不经过常规公网国际出口拥堵段，因此在电信、联通、移动三网跨区访问时，首包响应与连接稳定性通常优于普通直连节点。实际使用时，建议在客户端开启「自动测速（URL-Test）」并优先选取香港、日本、新加坡等近岸低延迟分组。',
    useCases: [
      {
        scene: '日常网页浏览与学术资料检索',
        level: '强烈推荐',
        detail: '200 GB/月配额极其宽裕，高频访问 Google Scholar、GitHub、文档站几乎无需担心流量见底。',
      },
      {
        scene: 'YouTube / Netflix 高清流媒体',
        level: '强烈推荐',
        detail: '大流量档位非常适合长视频观看；开启 1080P60 或 4K 时建议优选带宽充裕的港日新节点。',
      },
      {
        scene: 'AI 工具与代码辅助（ChatGPT / Cursor）',
        level: '表现均衡',
        detail: '建议在分流规则中将 OpenAI、Anthropic 等域名指定到非香港地区（如美/日/新）落地节点，减少风控验证。',
      },
      {
        scene: '高并发跨境团队或低延迟竞技',
        level: '按需备选',
        detail: '定位偏向高性价比个人主力；若对极低抖动或企业级稳定有严苛要求，可与高端纯专线品牌组合使用。',
      },
    ],
    planAdvice:
      '入门月付 ¥8 含 200 GB 已经是性价比极高的黄金甜点位。首次购买时请留意官网面板实时展示的节点倍率说明与优惠券活动，优先选择「月付」验证自家宽带在晚 20:00–23:00 的实际吞吐表现，确认无断流后再决定是否升级更高档位或延长周期。',
    pros: [
      '¥8 起步即可拥有 200 GB/月流量，性价比在同档位中处于第一梯队。',
      '具备 IEPL / IPLC 专线标签，基础传输架构优于廉价公网直连机场。',
      '单月试错成本低，既能胜任个人主力，也很适合作为多机场方案中的大流量主力槽位。',
    ],
    cons: [
      '低价大流量品牌在热点时段容易迎来较高在线人数，需善用客户端自动切换较空闲节点。',
      '公开起步价可能随不同套餐档位与优惠活动波动，结账前需以面板实时标注为准。',
    ],
    faqs: [
      {
        question: '微风网络 200 GB 流量普通人一个月够用吗？',
        answer:
          '对绝大多数个人用户来说非常充裕。若每天刷 1–2 小时 1080P 视频加上日常办公、AI 对话与网页浏览，月消耗通常在 60–120 GB 之间；即使偶尔观看 4K 视频，200 GB 也能留出舒适余量。',
      },
      {
        question: '为什么访问部分 AI 工具时偶尔需要验证？',
        answer:
          '这通常与落地 IP 地区政策或共享 IP 频次有关，建议在分流规则里将 AI 相关域名固定指向日本、新加坡或美国节点，避开受限地区即可显著改善体验。',
      },
      {
        question: '适合直接买年付吗？',
        answer:
          '无论任何机场品牌，我们都建议首次先购入 1 个月月付，连续观察 2–3 周（尤其是晚高峰时段）确认本地宽带适配度后，再考虑季付或更长周期。',
      },
    ],
    relatedSlugs: ['flycat', 'dalaocloud', 'flyv'],
    _source: 'https://jiediantuijian.shop/airport/breezenet/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'twilight',
    name: '暮光网络',
    initial: '暮',
    logoUrl: '/images/logos/twilight.png',
    lineSummary: '专线节点',
    summary: '主打稳定专线节点与均衡流量配额，适合日常 YouTube 4K 播放与常规办公。',
    tags: ['优质机场', '专线节点', '4K影音'],
    affUrl: 'https://varnexa.twilightaff.com/#/?code=8EtJCnBT',
    plans: [
      {
        planName: '基础月付套餐',
        priceRmb: '¥20',
        billingCycle: '月付',
        trafficDisplay: '120 GB/月',
        line: '专线节点',
      },
    ],
    positioning: '稳健均衡的 20 元档专线影音与办公主力',
    overview: [
      '暮光网络定位于 20 元档的「优质主力机场」区间，基础月付套餐定价 ¥20/月并配备 120 GB/月流量。相较于一味压低单价的入门机场，暮光网络更强调专线节点的持续可用性与带宽冗余管理，目标是在日常工作流与晚间影音娱乐之间取得可靠平衡。',
      '120 GB/月的配额精准覆盖了职场人士与中度内容消费者的月度刚需：白天可用于远程协作、查资料、拉取代码与 AI 辅助，晚间则可顺畅播放 YouTube 4K 等高码率流媒体，避免频繁切换节点带来的体验割裂。',
    ],
    highlights: [
      '20 元档均衡配置：定价与 120 GB 配额结构清晰，减少超卖导致的晚高峰拥挤风险。',
      '全链路专线定位：面向长连接办公与高清影音场景，注重丢包率与播放缓冲控制。',
      '4K 影音体验友好：适合经常观看高码率视频、直播推流与海外资讯的进阶用户。',
      '多场景省心主力：无需频繁折腾复杂节点筛选，适合追求“开箱即稳”的上班族。',
    ],
    specs: [
      { label: '核心定位', value: '优质机场 / 均衡办公与 4K 影音主力' },
      { label: '线路架构', value: '专线节点架构' },
      { label: '起步资费', value: '¥20 / 月（120 GB/月，约 ¥16.7/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、Surge、Sing-box' },
      { label: '推荐人群', value: '白领办公、YouTube 4K 观影用户、追求稳定主力订阅者' },
      { label: '建议策略', value: '优先作为主力订阅，搭配 Rule 分流节省无效国内流量消耗' },
    ],
    architectureAnalysis:
      '暮光网络主打专线节点架构，核心价值在于跨境段通过专用通道传输，避开国际公网出口在晚高峰（20:00–23:30）的路由绕路与高丢包问题。相比低价机场，20 元档的客单价为上游带宽采购留出了更健康的成本空间，在连续 4K 视频解码拉流、SSH/Git 长连接以及视频会议场景下往往能提供更平稳的速率曲线。',
    useCases: [
      {
        scene: 'YouTube 4K 与高清流媒体播放',
        level: '强烈推荐',
        detail: '专线吞吐稳定，拖动进度条起播响应快；若频繁看 4K，建议开启分流避免国内视频误走代理。',
      },
      {
        scene: '日常远程办公与技术检索',
        level: '强烈推荐',
        detail: 'Slack、Notion、GitHub、云控制台等工作站长连接不易中断，提升白天办公专注度。',
      },
      {
        scene: 'AI 生产力工具协同',
        level: '表现均衡',
        detail: '配合日、新、美节点使用主流对话与代码补全工具响应流畅。',
      },
      {
        scene: '超大规模下载（月耗 300GB+）',
        level: '按需备选',
        detail: '基础档 120 GB 更偏向常规办公与精选 4K 影音；重度下载用户建议查看更高档位或搭配大流量副机场。',
      },
    ],
    planAdvice:
      '¥20/月 含 120 GB 属于标准中端优质档位，适合希望告别“廉价节点频繁失联”的用户直接作为主力订阅。建议开启客户端的「规则模式（Rule）」而非全局模式，可将 120 GB 流量全部精准用在海外访问上，大幅延长有效续航。',
    pros: [
      '专线节点定位明确，20 元价格带在稳定性与成本之间拿捏均衡。',
      '面向 4K 影音与常规办公场景优化，适合作为长期省心主力。',
      '套餐结构直白，起步配额 120 GB 足够多数白领与日常用户月度使用。',
    ],
    cons: [
      '单位流量单价高于 10 元以内性价比机场，不适合纯粹追求极限低价或挂机下载的用户。',
      '若每月有重度 4K 连续剧或大体积镜像同步需求，基础 120 GB 可能需要升级套餐档位。',
    ],
    faqs: [
      {
        question: '暮光网络和 8–10 元入门机场的核心区别是什么？',
        answer:
          '主要体现在带宽冗余与晚高峰体验。20 元档优质机场通过更高客单价过滤掉部分高并发滥用流量，专线通道在晚间黄金时段的抖动与断流概率通常会更低。',
      },
      {
        question: '120 GB 用来看 YouTube 4K 能看多久？',
        answer:
          'YouTube 4K 视频每小时大约消耗 3–7 GB 流量（视帧率与编码而定），120 GB 约可支持 20–30 小时纯 4K 播放，或超过 80 小时 1080P 播放，配合办公使用非常合理。',
      },
      {
        question: '手机和电脑可以同时使用吗？',
        answer:
          '一般个人多设备（电脑 + 手机 + 平板）正常轮换或协同使用均可支持，具体同时在线 IP 限制请以官网套餐说明为准，避免多人拼车共享导致风控。',
      },
    ],
    relatedSlugs: ['kuajie', 'civet', 'lingdong'],
    _source: 'https://jiediantuijian.shop/airport/muguang/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'flycat',
    name: '飞猫云',
    initial: '飞',
    logoUrl: '/images/logos/flycat.png',
    lineSummary: 'IEPL / IPLC / 优质中转',
    summary: '7 元档位提供 150 GB/月流量，兼具性价比与多线中转/专线调度。',
    tags: ['性价比机场', '学生入门', '150GB'],
    affUrl: 'https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx',
    plans: [
      {
        planName: '入门月付套餐',
        priceRmb: '¥7',
        billingCycle: '月付',
        trafficDisplay: '150 GB/月',
        line: 'IEPL / IPLC / 优质中转',
        diffNote: '结账使用优惠码后可能低于标牌价，以面板实时结算为准',
      },
    ],
    positioning: '7 元档多线调度高性价比学生与入门首选',
    overview: [
      '飞猫云以 ¥7/月起步、提供 150 GB/月流量的强性价比组合在入门市场拥有极高关注度。更难得的是，它并未局限于单一传输路线，而是同时整合了 IEPL、IPLC 与优质中转多线调度策略，让预算有限的用户也能体验到分层级的节点资源。',
      '对于高校学生、预算敏感的个人用户，以及需要一条低成本高流量副线来分担主力机场流量的老手而言，飞猫云在价格门槛（约 ¥4.7/100GB）与日常实用性之间做到了极高的完成度。',
    ],
    highlights: [
      '极致亲民起步价：¥7/月起即可解锁 150 GB 流量，配合阶段性优惠码入手门槛更低。',
      '混合多线调度：融合 IEPL / IPLC 专线与优质中转，不同倍率或地区节点选择空间灵活。',
      '学生与入门友好：低月费无负担，日常查文献、看公开课、刷视频与开发文档一站搞定。',
      '主力/备用两相宜：既可独立担当入门主力，也适合作为高端专线的“大流量分流副卡”。',
    ],
    specs: [
      { label: '核心定位', value: '性价比机场 / 学生入门 / 高流量备用' },
      { label: '线路架构', value: 'IEPL / IPLC / 优质中转混合调度' },
      { label: '起步资费', value: '¥7 / 月（150 GB/月，约 ¥4.7/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、V2rayN、FlClash' },
      { label: '推荐人群', value: '在校学生、预算敏感型用户、双机场备份玩家' },
      { label: '建议策略', value: '留意面板节点倍率标识，将大流量下载导向低倍率中转节点' },
    ],
    architectureAnalysis:
      '飞猫云采用「专线 + 优质中转」的分层混合架构。在日常运营中，优质中转节点负责承接大部分常规网页与流媒体流量，控制整体成本；而 IEPL / IPLC 专线节点则用于保障跨网高优先级请求与低延迟需求。使用此类混合架构机场时，建议先查看订阅列表中的节点倍率（如 1x、1.5x 或 2x），按需分配日常流媒体与低延迟工作流。',
    useCases: [
      {
        scene: '高校学习、论文检索与网课视频',
        level: '强烈推荐',
        detail: '7 元月费对学生群体极其友好，150 GB 足以覆盖整月文献查询、YouTube 教程与软件更新。',
      },
      {
        scene: '日常社交与高清视频娱乐',
        level: '强烈推荐',
        detail: '常规 1080P 流媒体与社交平台刷图流畅，混合线路在单条入口波动时具备更多切换备选。',
      },
      {
        scene: '双机场架构中的备用/分流线路',
        level: '强烈推荐',
        detail: '配合高端纯专线机场使用时，可将大体积下载、视频缓存交给飞猫云，显著降低综合月费。',
      },
      {
        scene: '高要求跨国金融或低抖动竞技',
        level: '按需备选',
        detail: '对延迟抖动极度敏感的实时交互场景，建议优先选择专线节点分组或更高定位的纯专线品牌。',
      },
    ],
    planAdvice:
      '飞猫云入门月付仅 ¥7，非常适合直接月付入手体验。下单前可留意官网公告栏或结账页是否有可用优惠码（折后可能更低），同时确认不同线路节点的流量倍率，避免误连高倍率节点导致 150 GB 消耗过快。',
    pros: [
      '¥7 起步配 150 GB 流量，入门成本与流量性价比极具吸引力。',
      '混合 IEPL / IPLC / 优质中转架构，节点冗余度高于单一中转机场。',
      '非常适合学生群体或用于搭建“主力 + 备用”的高可靠双订阅方案。',
    ],
    cons: [
      '混合线路机场不同节点的性能与倍率可能存在差异，初次使用需要花 2 分钟筛选常用分组。',
      '特惠价格与优惠码规则会随活动周期变化，需以结账面板显示为准。',
    ],
    faqs: [
      {
        question: '飞猫云和微风网络都在 7–8 元档，该怎么选？',
        answer:
          '微风网络起步 ¥8 给到 200 GB，纯容量更突出；飞猫云起步 ¥7 给到 150 GB 且强调多线中转与专线混合调度。两者试错成本都极低，可结合自己本地宽带实测速度择优留用。',
      },
      {
        question: '什么是节点倍率？使用飞猫云时需要注意吗？',
        answer:
          '节点倍率指消耗 1 GB 实际流量扣除的套餐额度比例（例如 1x 扣 1 GB，2x 扣 2 GB）。建议在客户端节点名中留意倍率标注，日常看视频优先选 1x 节点。',
      },
      {
        question: '优惠码在哪里查看？',
        answer:
          '通常会在服务商官网首页公告、注册后的面板通知或节日活动页公布，结账前可先看一眼官网公告再下单。',
      },
    ],
    relatedSlugs: ['breezenet', 'flyv', 'firefly'],
    _source: 'https://jiediantuijian.shop/airport/feimaoyun/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'dalaocloud',
    name: '大佬云',
    initial: '大',
    logoUrl: '/images/logos/dalaocloud.png',
    lineSummary: '优质骨干中转 / 专线',
    summary: '18 元起提供 180 GB/月大流量，适合跨境电商、团队办公与高码率视频。',
    tags: ['优质机场', '大流量', '跨境办公'],
    affUrl: 'https://a01vipaff.dalaoyunaff.com/#/?code=4hCcAB8H',
    plans: [
      {
        planName: '主力月付套餐',
        priceRmb: '¥18',
        billingCycle: '月付',
        trafficDisplay: '180 GB/月',
        line: '优质骨干中转 / 专线',
      },
    ],
    positioning: '兼顾大流量与骨干专线的跨境办公主力机场',
    overview: [
      '大佬云在 15–20 元中端价格带中打出了非常有辨识度的组合拳：主力月付 ¥18/月即可提供 180 GB/月大流量，折合每 100 GB 仅需 ¥10。它在保持亲民中端定价的同时，依托「优质骨干中转 + 专线」混合承载架构，重点照顾到了跨境办公、多任务协作与高码率视频用户的带宽消耗需求。',
      '很多 20 元档优质机场的基础流量在 100–120 GB 之间，对于需要频繁同步云端素材、管理海外店铺后台或每天观看 4K 视频的用户来说略显紧凑。大佬云将起步配额拉升至 180 GB，在流量充裕度与线路品质之间找到了极佳的平衡点。',
    ],
    highlights: [
      '中端大流量甜点：¥18/月配 180 GB，比多数同价位优质机场多出 50%–80% 的流量空间。',
      '骨干中转 + 专线协同：兼顾三网接入稳定性与跨境吞吐速率，适应长时间高负载访问。',
      '跨境电商与办公适配：满足海外后台管理、社媒运营、云盘资料同步等高频流量场景。',
      '高码率影音无压力：大流量配额支撑长期 4K YouTube、素材预览与多终端日常共享。',
    ],
    specs: [
      { label: '核心定位', value: '优质机场 / 大流量主力 / 跨境办公' },
      { label: '线路架构', value: '优质骨干中转 / 专线' },
      { label: '起步资费', value: '¥18 / 月（180 GB/月，¥10/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、Surge、V2rayN' },
      { label: '推荐人群', value: '跨境电商运营、轻量团队办公、高码率 4K 视频用户' },
      { label: '建议策略', value: '作为全能型主力订阅，日常办公选专线节点，大文件传输选骨干中转' },
    ],
    architectureAnalysis:
      '大佬云采用「国内优质骨干网入口中转 + 跨境专线」的复合架构。国内骨干多线入口能够显著优化电信、联通、移动不同运营商用户的首跳路由，避免跨运营商绕行带来的额外延迟；跨境段则依托专线及优化通道维持晚高峰带宽吞吐，非常适合同时存在「稳定办公长连接」与「大流量媒体/素材拉取」双重需求的用户。',
    useCases: [
      {
        scene: '跨境电商运营与海外社媒管理',
        level: '强烈推荐',
        detail: '后台图片加载、商品页抓取与多平台运营消耗流量较大，180 GB 配额配合稳定线路非常从容。',
      },
      {
        scene: '高码率 4K 视频与日常多端影音',
        level: '强烈推荐',
        detail: '大流量基础叠加骨干高带宽输出，家庭或个人多设备日常观看高清视频不必紧盯流量条。',
      },
      {
        scene: '远程协作、代码开发与 AI 工作流',
        level: '强烈推荐',
        detail: '包依赖拉取（npm/pip/Docker）、云端文档与 AI 助手均能保持顺畅响应。',
      },
      {
        scene: '极端低延迟外服竞技联机',
        level: '表现均衡',
        detail: '近岸港日新节点可胜任常规联机；若追求极致竞技级低抖动，可优先选用其专线分组测试。',
      },
    ],
    planAdvice:
      '¥18/月含 180 GB 的主力套餐已经能够覆盖 85% 以上中重度用户的月度需求，是整站性价比与品质兼具的核心推荐档位之一。若用于跨境店铺等对固定地区 IP 有要求的业务，建议在客户端为对应域名手动锁定固定地区节点，避免自动测速频繁跳区触发风控。',
    pros: [
      '¥18/180 GB 的定价与流量配比在中端优质机场中极具竞争力。',
      '骨干中转结合专线架构，兼顾高带宽吞吐与晚高峰稳定性。',
      '适用面广，无论是跨境办公、开发者还是重度视频用户都能无缝上手。',
    ],
    cons: [
      '相较纯 IPLC/IEPL 高端旗舰，中转分组在极端晚高峰的延迟波动可能略大，需按场景选节点。',
      '跨境店铺登录类业务不建议频繁切换落地地区，需自行做好分流与节点锁定。',
    ],
    faqs: [
      {
        question: '大佬云适合跨境电商团队或个人运营使用吗？',
        answer:
          '非常适合用于日常选品、资料检索、社媒素材浏览和海外工具协作。如果涉及对独立纯净静态 IP 有严格要求的店铺主账号登录，仍建议配合专用住宅/静态 IP 方案，将大佬云用于日常高频运营与资料访问。',
      },
      {
        question: '180 GB 流量在同价位里算大吗？',
        answer:
          '非常充裕。20 元档多数优质机场起步流量在 100–120 GB，大佬云以 ¥18 提供 180 GB，在同等预算下明显更抗消耗。',
      },
      {
        question: '手机端和桌面端如何配置更省心？',
        answer:
          '推荐使用 Clash Verge Rev（桌面）与 Shadowrocket（iOS）或 FlClash（Android），导入订阅后开启 Rule 分流模式并按地区分组选择节点即可。',
      },
    ],
    relatedSlugs: ['twilight', 'kuajie', 'laddercloud'],
    _source: 'https://jiediantuijian.shop/airport/dalaocloud/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'wuyou',
    name: '无忧',
    initial: '无',
    logoUrl: '/images/logos/wuyou.png',
    lineSummary: 'IPLC',
    summary: '20 元以内可体验 IPLC 专线通道，适合轻中度办公学习与稳定日常访问。',
    tags: ['优质机场', 'IPLC', '轻中度'],
    affUrl: 'https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J',
    plans: [
      {
        planName: '标准月付套餐',
        priceRmb: '¥19',
        billingCycle: '月付',
        trafficDisplay: '100 GB/月',
        line: 'IPLC',
      },
    ],
    positioning: '20 元以内高稳定门槛的 IPLC 专线体验方案',
    overview: [
      '无忧（无忧连接 / Wuyou Link）主打「20 元以内直通 IPLC 专线」的务实路线。标准月付套餐定价 ¥19/月，提供 100 GB/月流量配额，将原本常见于 25–30 元档的 IPLC 国际私有专线门槛拉低至 20 元以内，非常适合看重连接质量胜过超大流量的轻中度用户。',
      '如果你日常主要需求是稳定的资料查询、学术办公、AI 对话工具、社交浏览以及适度高清视频，每月实际流量消耗通常在 40–90 GB 之间，无忧的 100 GB IPLC 方案能够把每一分预算都花在“低延迟、少断流”的线路品质上。',
    ],
    highlights: [
      '20 元内 IPLC 门槛：以 ¥19/月提供 IPLC 专线通道，性价比突出的专线入门选择。',
      '轻中度精准配额：100 GB/月贴合办公学习与日常浏览真实消耗，避免为用不完的流量买单。',
      '跨网稳定抗干扰：IPLC 点对点内网传输机制在敏感时段和晚高峰表现更具韧性。',
      '专注核心体验：不堆砌冗余噱头，适合追求长期省心、打开即连的日常用户。',
    ],
    specs: [
      { label: '核心定位', value: '优质机场 / IPLC 专线入门主力' },
      { label: '线路架构', value: 'IPLC 国际私有租用线路' },
      { label: '起步资费', value: '¥19 / 月（100 GB/月，¥19/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、Surge、Sing-box' },
      { label: '推荐人群', value: '轻中度办公学习者、AI 工具高频用户、追求专线稳定性的个人' },
      { label: '建议策略', value: '作为高稳定办公主力，搭配 Rule 分流确保 100 GB 精准消耗' },
    ],
    architectureAnalysis:
      'IPLC（International Private Leased Circuit）属于运营商级点对点私有专线，数据从国内入口直达海外落地端，全程不经过公网国际拥堵网关，天然具备低延迟、低丢包和抗干扰优势。无忧以 ¥19/100 GB 的紧凑配额控制单用户带宽占用，有助于在合理定价下维持 IPLC 通道的晚高峰流畅度。',
    useCases: [
      {
        scene: '日常办公、邮件协作与云端文档',
        level: '强烈推荐',
        detail: 'IPLC 低抖动特性保证网页秒开、远程会议与协作工具稳定在线，几乎感知不到代理存在。',
      },
      {
        scene: 'AI 对话与开发工具（ChatGPT / Claude / GitHub）',
        level: '强烈推荐',
        detail: '文字与代码交互流量消耗极低，100 GB 配合 IPLC 专线可提供极佳的实时流式输出体验。',
      },
      {
        scene: '适度高清流媒体与资讯浏览',
        level: '表现均衡',
        detail: '支持流畅观看 1080P/4K 视频，但若每天长时间追 4K 剧集，需留意 100 GB 月度配额。',
      },
      {
        scene: '重度大文件下载与离线缓存',
        level: '按需备选',
        detail: '100 GB 更适合“质优于量”的使用方式；重度下载建议搭配大流量副机场分担。',
      },
    ],
    planAdvice:
      '标准月付 ¥19 含 100 GB 是非常清晰的专线试水档位。建议新用户先购买 1 个月，重点在工作日白天办公与晚间 21:00 左右测试常用香港、日本、新加坡节点的延迟与丢包情况；只要不拿来挂机下载大文件，100 GB 对轻中度办公学习用户绰绰有余。',
    pros: [
      '不到 20 元即可用上 IPLC 专线架构，专线入门门槛低。',
      '面向轻中度办公与学习场景，延迟和稳定性表现扎实。',
      '配额克制有助于控制整体通道负载，提升单用户晚高峰体验。',
    ],
    cons: [
      '起步流量为 100 GB/月，对于重度 4K 视频或高频大文件同步用户可能偏紧。',
      '按单 GB 成本计算高于普通中转机场，更适合看重稳定性而非“堆流量”的人群。',
    ],
    faqs: [
      {
        question: '无忧的 100 GB IPLC 套餐适合哪些人？',
        answer:
          '最适合每天用电脑/手机办公、查资料、用 AI 工具、刷社交媒体以及适度看 YouTube 的轻中度用户。这类用户更怕“关键时刻断流”，而不是缺几百 GB 流量。',
      },
      {
        question: 'IPLC 相比普通中转优势在哪里？',
        answer:
          'IPLC 走的是运营商私有专线通道，跨出境链路拥堵概率和路由波动远低于普通公网中转，晚高峰延迟曲线通常更平稳。',
      },
      {
        question: '如何避免 100 GB 流量在不知不觉中用完？',
        answer:
          '务必在客户端开启「规则分流（Rule）」模式，确保国内视频、网盘、系统更新走直连（DIRECT），只在访问海外服务时走代理。',
      },
    ],
    relatedSlugs: ['civet', 'flashleap', 'twilight'],
    _source: 'https://jiediantuijian.shop/airport/wuyou/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'civet',
    name: '灵猫',
    initial: '灵',
    logoUrl: '/images/logos/civet.jpg',
    lineSummary: 'IPLC',
    summary: '面向白领办公与 4K 流媒体用户的 IPLC 专线机场，稳定性表现均衡。',
    tags: ['高端机场', 'IPLC', '4K流媒体'],
    affUrl: 'https://vip02.civetaff.com/#/?code=SXY8qyrG',
    plans: [
      {
        planName: 'IPLC 月付套餐',
        priceRmb: '¥25',
        billingCycle: '月付',
        trafficDisplay: '150 GB/月',
        line: 'IPLC',
      },
    ],
    positioning: '白领办公与 4K 影音兼修的均衡型高端 IPLC 机场',
    overview: [
      '灵猫定位于 25 元档高端 IPLC 专线梯队，IPLC 月付套餐定价 ¥25/月并配备 150 GB/月流量。与偏重入门体验的 19 元 100 GB 专线相比，灵猫在流量容量与高峰带宽余量上进一步加码，精准契合都市白领、自由职业者与高清影音爱好者的全天候需求。',
      '无论是白天高频的跨国会议、海外 SaaS 后台与开发文档检索，还是晚间回到家打开大屏观看 YouTube 4K、Netflix 等流媒体内容，灵猫都以“均衡、少折腾、长期稳”为核心卖点，适合作为主力订阅长期持有。',
    ],
    highlights: [
      '高端 IPLC 专线承载：跨网低丢包、抗晚高峰拥塞能力处于中高水准。',
      '150 GB 黄金配额：相比 100 GB 档多出 50% 冗余，兼顾白天办公与夜间 4K 影音。',
      '流媒体体验友好：高带宽峰值支撑 4K 视频流畅起播与进度条快速拖动。',
      '白领省心定位：无需频繁手工切节点，配合客户端自动测速即可维持流畅体验。',
    ],
    specs: [
      { label: '核心定位', value: '高端机场 / 白领办公与 4K 流媒体主力' },
      { label: '线路架构', value: 'IPLC 国际专线' },
      { label: '起步资费', value: '¥25 / 月（150 GB/月，约 ¥16.7/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、Surge、Stash' },
      { label: '推荐人群', value: '职场白领、远程办公者、4K 流媒体爱好者' },
      { label: '建议策略', value: '作为核心主力订阅长期使用，先月付验证本地 ISP 接入延迟' },
    ],
    architectureAnalysis:
      '灵猫以 IPLC 专线作为核心骨干传输，省去了公网跨境路由中的多跳不可控节点。在 25 元/150 GB 的商业模型下，服务商拥有更充裕的带宽采购预算来保障单节点并发峰值，这使得它在晚间 20:00–23:30 的流媒体高峰期依然能维持较高码率输出，同时保持低延迟的网页与 API 交互体验。',
    useCases: [
      {
        scene: '4K 流媒体影音（YouTube / Netflix / Disney+）',
        level: '强烈推荐',
        detail: '150 GB 流量与 IPLC 带宽结合得恰到好处，家庭电视端、平板与电脑观影体验连贯。',
      },
      {
        scene: '职场远程办公与海外 SaaS 工具',
        level: '强烈推荐',
        detail: 'Figma、Notion、Slack、Google Workspace、海外网盘等日常工作流稳定流畅。',
      },
      {
        scene: 'AI 生产力套件与开发者环境',
        level: '强烈推荐',
        detail: '多地区落地节点便于灵活分流 OpenAI、Claude、Gemini、GitHub Copilot 等服务。',
      },
      {
        scene: '超低预算轻量试水',
        level: '按需备选',
        detail: '月付 ¥25 属于中高端投入，预算 10 元以内的用户建议先看微风网络或飞猫云。',
      },
    ],
    planAdvice:
      '¥25/月含 150 GB 在高端 IPLC 阵营中定价非常标准且均衡。如果你已经受够了低价机场晚高峰卡顿、需要一款能同时扛起“白天工作 + 晚上 4K 娱乐”的主力机场，建议直接从灵猫的月付套餐切入实测。',
    pros: [
      'IPLC 专线品质扎实，白天办公与晚高峰影音表现均衡。',
      '150 GB/月配额恰到好处，减少重度观影带来的流量焦虑。',
      '定位清晰，非常适合作为长期稳定的单一主力机场。',
    ],
    cons: [
      '月付 ¥25 门槛高于性价比入门品牌，不适合仅偶尔查资料的极轻度用户。',
      '流媒体解锁状态会随平台风控动态变化，特定剧集地区建议实测节点解锁情况。',
    ],
    faqs: [
      {
        question: '灵猫和闪跃价格很接近（¥25 vs ¥24），两者怎么选？',
        answer:
          '灵猫更偏向“白领办公 + 4K 影音”的综合均衡体验；闪跃则更强调“IPLC 纯专线低延迟与抗晚高峰抖动”，偏爱外服联机或对延迟极其敏感的用户可重点对比闪跃，偏日常办公影音可优先考虑灵猫。',
      },
      {
        question: '可以在 Apple TV 或电视盒子上用吗？',
        answer:
          '可以。配合 Surge for Apple TV、Stash、Shadowrocket 或软路由（OpenClash / Mihomo）即可在大屏端畅享 4K 流媒体。',
      },
      {
        question: '150 GB 流量按月重置吗？',
        answer:
          '常规月付套餐均按计费周期每月重置流量（具体以购买日还是自然月重置，请以官网用户面板提示为准）。',
      },
    ],
    relatedSlugs: ['flashleap', 'invisible', 'wuyou'],
    _source: 'https://jiediantuijian.shop/airport/lingmao/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'flashleap',
    name: '闪跃',
    englishName: 'FlashLeap',
    initial: '闪',
    logoUrl: '/images/logos/flashleap.jpg',
    lineSummary: 'IPLC 纯专线',
    summary: '主打 IPLC 纯专线低延迟传输，适合外服联机与对晚高峰抖动敏感的用户。',
    tags: ['高端机场', 'IPLC纯专线', '低延迟'],
    affUrl: 'https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3',
    plans: [
      {
        planName: '纯专线月付套餐',
        priceRmb: '¥24',
        billingCycle: '月付',
        trafficDisplay: '150 GB/月',
        line: 'IPLC 纯专线',
      },
    ],
    positioning: '专注低延迟与抗抖动的 IPLC 纯专线高端机场',
    overview: [
      '闪跃（FlashLeap）在高端机场阵营中以「IPLC 纯专线 + 低延迟」作为鲜明技术标签。其纯专线月付套餐定价 ¥24/月，提供 150 GB/月流量，所有主力节点均围绕低延迟、低抖动与高稳定传输构建，而非用低价公网中转充数。',
      '对于外服联机玩家、高频实时语音/视频会议用户、远程桌面（RDP/SSH）开发者以及对晚高峰卡顿“零容忍”的进阶用户来说，闪跃在 24 元价位提供了非常纯粹的专线体验。',
    ],
    highlights: [
      '纯粹 IPLC 专线架构：全线强调专线直连品质，降低晚高峰跨网抖动与丢包风险。',
      '低延迟响应导向：近岸香港、日本、新加坡等线路面向实时交互与外服联机深度优化。',
      '24 元 150 GB 竞争定价：在纯专线高端梯队中具备不错的流量性价比（¥16/100GB）。',
      '长连接稳健可靠：SSH 终端、远程开发、即时语音与高频 API 请求断线率更低。',
    ],
    specs: [
      { label: '核心定位', value: '高端机场 / 低延迟纯专线 / 外服与开发者主力' },
      { label: '线路架构', value: 'IPLC 纯专线' },
      { label: '起步资费', value: '¥24 / 月（150 GB/月，¥16/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Surge、Shadowrocket、Sing-box（支持 TUN）' },
      { label: '推荐人群', value: '外服联机玩家、SSH/远程桌面开发者、晚高峰重度敏感用户' },
      { label: '建议策略', value: '联机或实时交互优先开启 TUN 模式并手工锁定最低延迟的近岸节点' },
    ],
    architectureAnalysis:
      '相比混合线路机场，IPLC 纯专线的最大价值在于“体验一致性”——不会因为自动切换落到普通中转节点而突然出现延迟飙升或丢包。闪跃重点优化了国内入口到海外近岸节点的端到端 RTT（往返时延）与抖动（Jitter）控制，在晚间 20:00–23:00 骨干网拥塞时段依然能够维持紧凑的延迟分布。',
    useCases: [
      {
        scene: '外服联机与游戏平台加速（Steam / 主机 / 手游）',
        level: '强烈推荐',
        detail: '低抖动、少丢包是联机体验的生命线；配合 TUN 模式与 UDP 转发可有效改善连接质量。',
      },
      {
        scene: 'SSH 远程开发、视频会议与实时协作',
        level: '强烈推荐',
        detail: '敲击终端命令无明显粘滞感，Zoom / Teams / Discord 语音画面同步更稳。',
      },
      {
        scene: '4K 流媒体与 AI 生产力工具',
        level: '强烈推荐',
        detail: '150 GB 配额叠加纯专线高吞吐，日常娱乐与 AI 对话同样游刃有余。',
      },
      {
        scene: '纯大流量离线挂机下载',
        level: '按需备选',
        detail: '将纯专线流量用于大体积网盘拉取较为浪费，建议大文件任务交给低价大流量副机场。',
      },
    ],
    planAdvice:
      '¥24/月含 150 GB 的纯专线月付套餐定位精准。若用于游戏联机或远程桌面，建议在客户端中关闭频繁自动跳节点，改为手动测速后固定在延迟最低且波动最小的近岸节点（如香港或日本），并在首次月付周期内于晚高峰实测 UDP 与丢包表现。',
    pros: [
      'IPLC 纯专线架构纯净度高，延迟与抖动控制面向高端需求。',
      '¥24/150 GB 在纯专线高端梯队中价格适中，没有虚高溢价。',
      '对开发者、远程会议及外服联机等实时性敏感场景极为友好。',
    ],
    cons: [
      '机场代理本质仍不同于商业专线游戏加速器，部分强反作弊或严格锁区网游仍需按实测为准。',
      '起步月付 ¥24 高于普通中转机场，更适合对网络质量有明确追求的用户。',
    ],
    faqs: [
      {
        question: '用闪跃玩外服游戏需要怎么设置？',
        answer:
          '建议在 Clash Verge Rev / Mihomo 或 Sing-box 中开启 TUN 模式，确认目标节点支持 UDP 转发，并针对游戏区服手动选择对应地区（如日服选日本、亚服选香港/新加坡）的低延迟节点。',
      },
      {
        question: '闪跃和隐形人都是 24 元纯专线，差别在哪？',
        answer:
          '闪跃主打 IPLC 纯专线（150 GB/月），偏向低延迟联机与抗晚高峰抖动；隐形人主打 IEPL 纯专线（144 GB/月），更强调高纯净度落地与跨境团队/AI 工具防风控场景。',
      },
      {
        question: '适合移动宽带或长城宽带等非电信用户吗？',
        answer:
          'IPLC 专线在国内入口通常采用多线 BGP 接入，对移动、联通及中小宽带的跨网兼容性明显优于普通单线直连，但仍建议先月付 1 个月亲自测试本地首跳延迟。',
      },
    ],
    relatedSlugs: ['invisible', 'civet', 'wavenet'],
    _source: 'https://jiediantuijian.shop/airport/flashleap/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'firefly',
    name: '萤火虫',
    englishName: 'Firefly',
    initial: '萤',
    logoUrl: '/images/logos/firefly.png',
    lineSummary: '优质线路',
    summary: '8 元起提供 60 GB/月轻量配额，适合轻度资料检索与预算有限群体。',
    tags: ['性价比机场', '轻量套餐'],
    affUrl: 'https://vip02.fireflyaff.com/#/?code=uTKLkAyC',
    plans: [
      {
        planName: '轻量月付套餐',
        priceRmb: '¥8',
        billingCycle: '月付',
        trafficDisplay: '60 GB/月',
        line: '优质线路',
      },
    ],
    positioning: '8 元轻量刚需型资料检索与日常低消耗订阅',
    overview: [
      '萤火虫（Firefly）主打「轻量、低负担、够用就好」的订阅理念：轻量月付套餐定价 ¥8/月，配备 60 GB/月流量与优质优化线路。它并没有盲目堆砌数百 GB 的虚标流量，而是瞄准了每月只需查文献、看文档、用 AI 助手和刷图文社交的轻度用户群体。',
      '现实中，很多用户买了几百 GB 的套餐，月底结算却发现只用了不到 30 GB。萤火虫通过 60 GB 的克制配额控制整网带宽压力，让预算有限的轻度用户以不到十元的月成本获得更清爽、稳定的日常访问体验。',
    ],
    highlights: [
      '8 元低门槛起步：适合预算敏感的轻度用户，月度开支几乎无感。',
      '60 GB 克制配额：减少重度下载用户抢占带宽，有利于维持轻量化网页访问的流畅度。',
      '资料与 AI 场景精准匹配：纯文字网页、学术论文、代码文档与 AI 对话极省流量。',
      '轻量备用好选择：可作为随身手机端或主机场维护时的低成本应急备线。',
    ],
    specs: [
      { label: '核心定位', value: '性价比机场 / 轻量资料检索 / 应急备线' },
      { label: '线路架构', value: '优质优化线路' },
      { label: '起步资费', value: '¥8 / 月（60 GB/月，约 ¥13.3/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、V2rayN' },
      { label: '推荐人群', value: '学术检索用户、轻度社交/新闻浏览者、预算有限人群' },
      { label: '建议策略', value: '务必开启 Rule 分流模式，避免视频自动高码率消耗轻量配额' },
    ],
    architectureAnalysis:
      '萤火虫采用面向日常高可用优化的优质线路架构。由于起步套餐将单月配额控制在 60 GB，天然筛除了大量 P2P、BT 与全天候 4K 挂机下载的重负载流量，这使得同规模带宽资源能够更均匀地服务于高频小包请求（网页加载、API 调用、即时通讯与邮件收发）。',
    useCases: [
      {
        scene: 'Google 检索、学术论文与技术文档阅读',
        level: '强烈推荐',
        detail: '纯图文与 PDF 文献消耗流量极低，60 GB 足以支撑高强度全月科研与学习检索。',
      },
      {
        scene: 'ChatGPT / Claude 等 AI 文本对话',
        level: '强烈推荐',
        detail: '文本流式交互每月通常仅消耗数 GB，8 元轻量套餐完全能够满足日常高频提问。',
      },
      {
        scene: '轻度视频观看（720P / 1080P 偶尔观看）',
        level: '轻量适用',
        detail: '偶尔观看教程或新闻视频无压力，但不建议长期开启 4K 自动播放以免提前耗尽 60 GB。',
      },
      {
        scene: '重度 4K 追剧或大体积云盘同步',
        level: '按需备选',
        detail: '重度流量用户建议直接选择微风网络（200 GB）或大佬云（180 GB）等大流量档位。',
      },
    ],
    planAdvice:
      '萤火虫 ¥8/60 GB 是一套非常典型的「按需消费」轻量方案。如果你清楚自己每月海外流量稳定在 50 GB 以内，选它既省钱又省心；若后续发现观影需求增加，可随时在面板升级更高流量套餐，或搭配大流量品牌使用。',
    pros: [
      '¥8/月门槛低，适合轻度刚需与低预算群体。',
      '60 GB 克制配额有助于过滤滥用流量，日常网页与文字交互更轻快。',
      '适合作为主订阅之外的低成本“第二备线”常备。',
    ],
    cons: [
      '60 GB 流量在同价位（如 ¥7–8 档）中属于偏小配额，不适合视频重度用户。',
      '若忘记开启规则分流而误走全局模式，国内大流量应用会很快耗尽额度。',
    ],
    faqs: [
      {
        question: '60 GB 流量到底能用多久？',
        answer:
          '如果只用于网页搜索、看新闻、用 ChatGPT、刷 X/Instagram 图文以及偶尔看几段 1080P 视频，60 GB 一个月通常用不完；但若每天看 2 小时以上高清长视频，则建议选 150 GB 以上套餐。',
      },
      {
        question: '为什么同是 ¥8，萤火虫是 60 GB 而微风网络是 200 GB？',
        answer:
          '各家品牌的定价与流量控制策略不同：大流量策略主打容量冗余，轻量策略则通过限制配额来控制整体并发负载。你可以根据自己每月真实用量按需挑选。',
      },
      {
        question: '新手用萤火虫需要复杂配置吗？',
        answer:
          '不需要。在常用客户端导入订阅链接后，选择「规则模式（Rule）」并开启自动测速即可日常使用。',
      },
    ],
    relatedSlugs: ['breezenet', 'flycat', 'flyv'],
    _source: 'https://jiediantuijian.shop/airport/firefly/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'kuajie',
    name: '跨界',
    initial: '跨',
    logoUrl: '/images/logos/kuajie.jpg',
    lineSummary: '全专线架构',
    summary: '全专线架构保障多任务跨设备办公连接，适合跨境电商与轻量团队。',
    tags: ['优质机场', '全专线', '跨境办公'],
    affUrl: 'https://vip02.kuajieaff.com/#/?code=gUdHVaoC',
    plans: [
      {
        planName: '全专线月付套餐',
        priceRmb: '¥20',
        billingCycle: '月付',
        trafficDisplay: '120 GB/月',
        line: '全专线架构',
      },
    ],
    positioning: '面向跨境办公与多设备协同的 20 元档全专线机场',
    overview: [
      '跨界以「全专线架构」作为核心卖点，全专线月付套餐定价 ¥20/月，提供 120 GB/月流量。不同于只在部分高倍率分组提供专线的混合机场，跨界强调全节点统一专线承载，重点解决跨境电商从业者、外贸办公人员及轻量团队在多设备并行操作时最头疼的断流与节点质量参差不齐问题。',
      '在 20 元中端优质档位中，120 GB 全专线方案非常适合白天高强度海外协作（海外邮箱、ERP/后台、在线文档、即时通讯）与日常多端同步，把稳定性直接转化为工作效率。',
    ],
    highlights: [
      '全节点专线一致性：全专线架构减少“切到普通节点就卡顿”的体验落差。',
      '跨境办公场景导向：针对多标签页海外后台、云协作与长连接会话稳定性优化。',
      '20 元全专线甜点价：¥20/120 GB 在全专线品类中定价克制，适合长期生产力投入。',
      '多设备协同省心：电脑、手机与平板多端切换办公体验连贯。',
    ],
    specs: [
      { label: '核心定位', value: '优质机场 / 全专线跨境办公主力' },
      { label: '线路架构', value: '全专线架构' },
      { label: '起步资费', value: '¥20 / 月（120 GB/月，约 ¥16.7/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、Surge、Sing-box' },
      { label: '推荐人群', value: '跨境电商/外贸办公、远程协作团队、重视专线一致性的白领' },
      { label: '建议策略', value: '按业务地区固定分流节点，月付实测确认目标平台访问稳定后再续费' },
    ],
    architectureAnalysis:
      '全专线架构的核心优势在于所有地区落地节点前端均经由专用跨境链路接入，避免了混合机场在晚高峰或部分地区线路切换时退化为公网直连的风险。对于需要同时打开海外电商后台、即时聊天工具、云表格与社媒素材库的跨境办公场景，全专线带来的低丢包与低重连率能够显著减少页面超时与登录态异常掉落。',
    useCases: [
      {
        scene: '跨境电商选品、外贸沟通与海外办公后台',
        level: '强烈推荐',
        detail: '全专线保障多任务并发请求顺畅，WhatsApp / Telegram / 海外邮箱与独立站后台响应稳定。',
      },
      {
        scene: '轻量团队日常多设备协作',
        level: '强烈推荐',
        detail: 'Notion、Slack、Figma、Google Drive 等云端工具长连接稳健，减少频繁刷新重试。',
      },
      {
        scene: 'AI 工具与日常 1080P/4K 流媒体',
        level: '表现均衡',
        detail: '120 GB 足以兼顾日常 AI 对话与适度高清视频观看。',
      },
      {
        scene: '重度大流量影视下载',
        level: '按需备选',
        detail: '基础档 120 GB 偏重办公效率，若需每月数百 GB 下载可考虑升级档位或搭配大流量机场。',
      },
    ],
    planAdvice:
      '¥20/月含 120 GB 的全专线套餐非常契合办公生产力定位。建议跨境办公用户为常用平台（如邮件、社媒、AI 工具）在客户端配置固定的地区分流规则，既能避免频繁变动落地 IP，又能让 120 GB 流量全部用在刀刃上。',
    pros: [
      '全专线架构保证各地区节点质量下限高，减少筛选试错时间。',
      '¥20/120 GB 在全专线机场中性价比表现突出。',
      '非常贴合跨境办公、外贸沟通与多设备日常主力需求。',
    ],
    cons: [
      '起步 120 GB 流量面向办公与轻中度娱乐，重度 4K 视频用户需关注用量。',
      '跨境电商强风控主店铺登录仍需遵循平台 IP 规范，不建议与公共节点混用同一主账号。',
    ],
    faqs: [
      {
        question: '跨界和大佬云都标注适合跨境办公，该怎么选？',
        answer:
          '大佬云（¥18 / 180 GB）采用骨干中转+专线，优势是流量更大、单价更低，适合图片/视频素材消耗大的运营；跨界（¥20 / 120 GB）主打全专线架构，优势是各节点专线一致性更高，适合偏重长连接稳定办公的用户。',
      },
      {
        question: '全专线架构在晚高峰还会卡吗？',
        answer:
          '全专线能够绕开公网国际出口拥堵，大幅降低晚高峰卡顿概率；但实际速度仍受本地宽带质量与单节点瞬时负载影响，建议先月付在晚 21:00 左右实测。',
      },
      {
        question: '轻量团队多人共用一个账号合适吗？',
        answer:
          '不同套餐对同时在线设备数与 IP 数有明确限制，多人团队建议按成员独立订阅或查阅官网企业/团队档位规则，避免触发共享风控。',
      },
    ],
    relatedSlugs: ['dalaocloud', 'twilight', 'invisible'],
    _source: 'https://jiediantuijian.shop/airport/kuajiecloud/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'invisible',
    name: '隐形人',
    initial: '隐',
    logoUrl: '/images/logos/invisible.png',
    lineSummary: 'IEPL 纯专线',
    summary: 'IEPL 纯专线架构搭配高纯净度落地节点，适合跨境团队与 AI 工具重度用户。',
    tags: ['高端机场', 'IEPL纯专线', 'AI节点'],
    affUrl: 'https://varnexa.invisibleaff.com/#/?code=5BkMj6bD',
    plans: [
      {
        planName: 'IEPL 专线月付',
        priceRmb: '¥24',
        billingCycle: '月付',
        trafficDisplay: '144 GB/月',
        line: 'IEPL 纯专线',
      },
    ],
    positioning: '高纯净度落地与 AI/跨境重度用户的 IEPL 纯专线旗舰',
    overview: [
      '隐形人（Invisible）在高端机场领域极具针对性：以「IEPL 纯专线 + 高纯净度落地节点」为核心壁垒，IEPL 专线月付定价 ¥24/月、提供 144 GB/月流量。对于每天重度依赖 ChatGPT、Claude、Gemini、Cursor 等 AI 工具以及海外专业 SaaS 的开发者和跨境团队而言，节点落地 IP 的纯净度直接决定了是否频繁弹出验证码或遭遇服务拦截。',
      '隐形人将核心投入集中在 IEPL 专线传输质量与落地 IP 维护上，既保障了国内到海外的低延迟高稳定通道，又兼顾了海外目标站点的友好度，是 2026–2027 年 AI 生产力时代非常值得关注的纯专线品牌。',
    ],
    highlights: [
      'IEPL 纯专线承载：以太网级专线穿透跨境出口，低延迟、抗干扰能力出色。',
      '高纯净度落地导向：重点优化落地 IP 声誉，减少 AI 平台与海外服务风控弹窗。',
      'AI 工具重度友好：非常适合 ChatGPT、Claude、Cursor、GitHub Copilot 等高频工作流。',
      '24 元 144 GB 精准定位：面向效率优先的专业用户与跨境团队，稳定性与成本均衡。',
    ],
    specs: [
      { label: '核心定位', value: '高端机场 / AI 工具主力 / 高纯净度 IEPL 纯专线' },
      { label: '线路架构', value: 'IEPL 纯专线 + 高纯净度落地' },
      { label: '起步资费', value: '¥24 / 月（144 GB/月，约 ¥16.7/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Surge、Shadowrocket、Sing-box' },
      { label: '推荐人群', value: 'AI 工具重度用户、软件开发者、跨境运营与专业团队' },
      { label: '建议策略', value: '为 AI 与关键业务配置固定地区分流规则，发挥纯净落地优势' },
    ],
    architectureAnalysis:
      'IEPL（International Ethernet Private Line）属于二层以太网国际专线，传输效率高、协议封装开销低，在面对突发高并发与长连接保持时表现尤为稳健。在此基础上，隐形人强调落地端 IP 纯净度管理——通过甄选优质机房或低滥用风险 IP 段，有效降低 Cloudflare 人机验证、Google 验证码以及 AI 服务拒绝访问的频率。',
    useCases: [
      {
        scene: 'AI 编程与大模型重度工作流（Claude / ChatGPT / Cursor）',
        level: '强烈推荐',
        detail: '低延迟流式响应配合高纯净度落地，大幅减少会话中断、降智或频繁人机验证烦恼。',
      },
      {
        scene: '跨境团队协作与海外专业 SaaS',
        level: '强烈推荐',
        detail: 'AWS/GCP 控制台、Stripe、Shopify、海外支付与社媒工具访问环境更清爽。',
      },
      {
        scene: '4K 高清流媒体与日常多端浏览',
        level: '强烈推荐',
        detail: 'IEPL 纯专线高带宽叠加 144 GB 配额，下班后观看 4K 流媒体同样流畅。',
      },
      {
        scene: '极低预算或纯大流量挂机下载',
        level: '按需备选',
        detail: '专业纯专线更适合生产力与高稳定需求，大体积离线下载建议交由低价副机场分担。',
      },
    ],
    planAdvice:
      '¥24/月含 144 GB 的 IEPL 纯专线套餐是 AI 重度用户与开发者的理想主力配置。建议在 Clash/Mihomo 中将 `openai.com`、`anthropic.com`、`claude.ai`、`googleapis.com` 等域名单独建策略组并指向日本、新加坡或美国节点，最大化发挥其高纯净度落地价值。',
    pros: [
      'IEPL 纯专线架构稳定可靠，延迟与抗晚高峰能力处于第一梯队。',
      '强调高纯净度落地节点，直击 AI 工具与海外网站风控痛点。',
      '¥24/144 GB 在同类高端纯专线中定位合理，适合长期生产力投入。',
    ],
    cons: [
      '共享代理环境下的 IP 纯净度受全体用户行为影响，仍需配合规范分流与地区选择。',
      '价格属于高端档位，预算敏感的纯轻度浏览用户可优先评估性价比档位。',
    ],
    faqs: [
      {
        question: '为什么用普通低价机场访问 Claude/ChatGPT 经常报错或弹验证？',
        answer:
          '低价机场用户密度高且常使用廉价机房 IP，容易被 AI 平台风控系统标记为高风险代理。选择强调高纯净度落地的 IEPL 专线品牌（如隐形人）并固定在支持地区节点，能明显改善这一问题。',
      },
      {
        question: 'IEPL 和 IPLC 在日常使用中体感差别大吗？',
        answer:
          '两者都属于高质量跨境专线，日常延迟与稳定性都远超公网直连。IEPL 在以太网承载效率与弹性扩展上很有优势，具体体感更取决于各家服务商的带宽冗余与落地维护水平。',
      },
      {
        question: '144 GB 对开发者和 AI 重度用户够用吗？',
        answer:
          '完全够用。代码拉取、AI 对话与技术文档消耗的流量远低于视频流媒体，144 GB 甚至还能留出相当充足的 4K 视频与多端同步空间。',
      },
    ],
    relatedSlugs: ['flashleap', 'civet', 'wavenet'],
    _source: 'https://jiediantuijian.shop/airport/yinxingren/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'flyv',
    name: '飞V',
    initial: 'V',
    logoUrl: '/images/logos/flyv.png',
    lineSummary: '优化线路',
    summary: '4.9 元起提供 100 GB/月流量，试错成本极低，适合入门或作为备用订阅。',
    tags: ['性价比机场', '备用机场'],
    affUrl: 'https://varnexa.flyvaff.com/#/?code=Ks7qO8qe',
    plans: [
      {
        planName: '入门月付套餐',
        priceRmb: '¥4.9',
        billingCycle: '月付',
        trafficDisplay: '100 GB/月',
        line: '优化线路',
      },
    ],
    positioning: '全站最低试错门槛的 4.9 元入门与应急备用机场',
    overview: [
      '飞V 是本站收录品牌中月付起步门槛最低的方案之一：入门月付仅需 ¥4.9/月，即可获得 100 GB/月流量与优化线路接入。不足五元的月度支出几乎消除了所有决策顾虑，让首次接触代理订阅的新手能够零压力走完“注册—导入客户端—分流上网”的完整流程。',
      '除了新手入门之外，飞V 还有一个非常实用的角色——「双机场架构中的低成本备用订阅」。对于已经购买了高端主力的用户，每月花 ¥4.9 准备一条 100 GB 的独立备用订阅，既能在主机场临时维护或节点波动时无缝顶上，也能随时分担软件安装包、镜像拉取等大流量任务。',
    ],
    highlights: [
      '极致低门槛：¥4.9/月起，全站最低的月付试错成本。',
      '100 GB 实用配额：不到五元即可拥有百 G 流量，日常网页、社交与应急绰绰有余。',
      '理想备用槽位：非常适合作为高端主力之外的第二条独立备用订阅。',
      '新手友好上手：低价即可完整体验 Clash / Shadowrocket 等主流客户端生态。',
    ],
    specs: [
      { label: '核心定位', value: '超低价入门 / 应急备用订阅' },
      { label: '线路架构', value: '优化线路' },
      { label: '起步资费', value: '¥4.9 / 月（100 GB/月，¥4.9/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、V2rayN、FlClash' },
      { label: '推荐人群', value: '首次体验新手、极致预算群体、需要备用机场的老用户' },
      { label: '建议策略', value: '非常适合作为备用订阅常备，或先月付熟悉客户端配置流程' },
    ],
    architectureAnalysis:
      '飞V 采用成本控制导向的优化线路架构，核心目标是在不到五元的月费区间内维持可用连接与合理带宽。相比昂贵的纯专线方案，优化线路在非高峰时段通常能流畅胜任日常网页、社交与常规高清视频；但在晚间 20:00–23:00 的全国宽带高峰期，不同地区的节点速度可能出现分化，建议善用客户端测速功能择优切换。',
    useCases: [
      {
        scene: '高端主力的应急备用线路',
        level: '强烈推荐',
        detail: '主机场偶发维护、订阅更新或本地宽带抽风时，4.9 元的独立备线能立刻救场不误事。',
      },
      {
        scene: '新手初次上手与日常轻度上网',
        level: '强烈推荐',
        detail: '极低试错成本，用于学习配置规则、查阅海外资料和日常社交毫无负担。',
      },
      {
        scene: '非高峰时段常规视频观看',
        level: '表现均衡',
        detail: '白天或深夜观看 1080P 视频通常较为顺畅，100 GB 流量足够日常消遣。',
      },
      {
        scene: '晚高峰 4K 观影或高稳定跨境办公',
        level: '按需备选',
        detail: '若对晚高峰零卡顿、低抖动或高纯净度 IP 有刚性需求，建议将主力交给 18–25 元档专线品牌。',
      },
    ],
    planAdvice:
      '¥4.9/月含 100 GB 属于“闭眼试错”档位，强烈推荐按月付费即可，无需为了微小折扣一次性锁死长周期。将其与一家 20 元档专线品牌（如灵猫、闪跃、大佬云）组合使用，往往能以不到 30 元的总预算获得远超单一订阅的可靠性。',
    pros: [
      '¥4.9/月起步，几乎零成本入门或充当备用订阅。',
      '100 GB/月流量在超低价档位中诚意十足。',
      '极适合用来搭建“主力专线 + 超低价备线”的容灾订阅体系。',
    ],
    cons: [
      '优化线路定位决定其在晚高峰拥塞抗性上无法与 20–30 元纯专线机场正面比拼。',
      '对落地 IP 纯净度要求极高的 AI 重度或跨境业务建议仍以高端主力为主。',
    ],
    faqs: [
      {
        question: '为什么资深用户常建议买一个 4.9 元的备用机场？',
        answer:
          '因为任何单一服务商都可能遇到临时维护、上游线路割接或突发波动。花几块钱多备一条不同上游的订阅，能在关键时刻保证不断联，性价比极高。',
      },
      {
        question: '飞V 可以直接当唯一的主力机场用吗？',
        answer:
          '如果你的需求以日常查资料、刷网页和偶尔看视频为主，且预算非常有限，完全可以先买一个月实测本地速度；如果每天有严肃办公或晚高峰 4K 需求，建议上探到 18–25 元档专线。',
      },
      {
        question: '买这么便宜的套餐需要注意什么？',
        answer:
          '核心原则是「坚持月付、不囤年付」。低价套餐边际利润薄，按月续费可以把所有不确定风险控制在 5 元以内。',
      },
    ],
    relatedSlugs: ['flycat', 'breezenet', 'firefly'],
    _source: 'https://jiediantuijian.shop/airport/feiv/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'laddercloud',
    name: '梯子云',
    englishName: 'LadderCloud',
    initial: '梯',
    logoUrl: '/images/logos/laddercloud.png',
    lineSummary: '优化中转 / 专线',
    summary: '优化中转结合专线通道，适合大流量下载与多设备日常共享使用。',
    tags: ['优质机场', '多设备'],
    affUrl: 'https://varnexa.ladderaff.com/#/?code=eC6eLAbq',
    plans: [
      {
        planName: '标准月付套餐',
        priceRmb: '¥25',
        billingCycle: '月付',
        trafficDisplay: '125 GB/月',
        line: '优化中转 / 专线',
      },
    ],
    positioning: '兼顾多设备日常共享与稳健吞吐的混合专线机场',
    overview: [
      '梯子云（LadderCloud）主打「优化中转 + 专线通道」的复合承载架构，标准月付套餐定价 ¥25/月，提供 125 GB/月流量。该品牌重点面向拥有手机、笔记本、平板、台式机甚至软路由等多终端协同需求的家庭与个人用户，强调多设备同时在线时的连接稳定与带宽调度能力。',
      '在实际日常环境中，不同设备对网络的要求各不相同：电脑端可能需要稳定低延迟的专线办公，而移动端或电视端则更看重流媒体缓冲与大文件下载带宽。梯子云通过中转与专线协同，让多设备共享一套订阅变得更加省心。',
    ],
    highlights: [
      '多设备协同友好：面向 PC、手机、平板及家庭多终端日常共享场景优化。',
      '中转 + 专线双轨保障：兼顾高吞吐下载能力与低延迟核心交互。',
      '带宽调度平稳：25 元中高端定价为节点带宽冗余和线路维护提供合理支撑。',
      '适配主流代理生态：全平台客户端开箱即用，方便家庭或个人跨设备同步订阅。',
    ],
    specs: [
      { label: '核心定位', value: '优质机场 / 多设备共享与稳定吞吐主力' },
      { label: '线路架构', value: '优化中转 / 专线混合通道' },
      { label: '起步资费', value: '¥25 / 月（125 GB/月，¥20/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、Surge、OpenClash' },
      { label: '推荐人群', value: '多设备重度用户、家庭软路由用户、日常下载与影音群体' },
      { label: '建议策略', value: '不同设备按用途分组选节点，先月付验证家庭宽带并发体验' },
    ],
    architectureAnalysis:
      '梯子云采用「优化中转 + 专线」混合架构。优化中转线路负责承接高带宽持续吞吐需求（如大体积资源下载、系统/应用更新与长视频流），而专线通道则保障低延迟交互和晚高峰抗拥塞能力。多终端并发使用时，可通过客户端策略组将不同应用自动导向最匹配的线路类型。',
    useCases: [
      {
        scene: '个人/家庭多终端日常共享（手机 + 电脑 + 平板）',
        level: '强烈推荐',
        detail: '跨设备切换流畅，适合将同一份主力订阅部署在随身设备与家中桌面端。',
      },
      {
        scene: '日常资源下载与高清流媒体观看',
        level: '强烈推荐',
        detail: '混合带宽结构有利于拉满下载速率，125 GB 配额满足常规家庭与个人影音需求。',
      },
      {
        scene: '日常远程办公与海外工具协作',
        level: '表现均衡',
        detail: '办公时段优先切入专线分组，可获得更稳定的网页与即时通讯连接。',
      },
      {
        scene: '极致预算控制（10 元以内）',
        level: '按需备选',
        detail: '¥25 属于中高端投入，预算紧凑的单一设备用户可优先考虑微风网络或飞猫云。',
      },
    ],
    planAdvice:
      '标准月付 ¥25 含 125 GB 适合拥有 3 台以上联网设备、希望用一份稳定订阅统一管理所有终端的用户。下单前建议核对官网对应档位的「同时在线设备/IP 数量」说明，并优先通过月付实测家庭多端并行时的真实速度。',
    pros: [
      '优化中转与专线结合，兼顾高吞吐下载与日常交互稳定性。',
      '对多设备日常使用与家庭场景适配度良好。',
      '支持主流全平台客户端，便于跨设备统一维护订阅配置。',
    ],
    cons: [
      '同为 ¥25 价位，起步流量 125 GB 略低于灵猫（150 GB）等部分纯专线竞品。',
      '混合线路需注意区分中转节点与专线节点的倍率及适用场景。',
    ],
    faqs: [
      {
        question: '梯子云适合部署在路由器（如 OpenClash）上全屋共享吗？',
        answer:
          '非常适合。部署在软路由上时，家庭所有设备共享出口仅计为单一路由网关，不仅管理省心，还能通过统一规则分流避免重复消耗流量。',
      },
      {
        question: '125 GB 多设备一起用会不会不够？',
        answer:
          '关键在于开启「规则分流（Rule）」确保国内流量直连。只要只有海外网页、办公与适度视频走代理，个人 3–4 台设备轮换使用 125 GB 通常足够；若多人高频看 4K，建议选购更高流量档位。',
      },
      {
        question: '使用大流量下载时有什么建议？',
        answer:
          '建议优先选择标明 1x 倍率且带宽充裕的优化中转节点进行大文件下载，把专线节点留给日常办公、语音和低延迟浏览。',
      },
    ],
    relatedSlugs: ['dalaocloud', 'wavenet', 'civet'],
    _source: 'https://jiediantuijian.shop/airport/laddercloud/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'wavenet',
    name: '浪网',
    englishName: 'WaveNet',
    initial: '浪',
    logoUrl: '/images/logos/wavenet.png',
    lineSummary: '自研客户端优化线路',
    summary: '自研优化线路与高带宽输出，面向高码率 4K 视频与重度网络用户。',
    tags: ['高端机场', '自研线路'],
    affUrl: 'https://varnexa.wavenetaff.com/#/?code=8fwQQBdy',
    plans: [
      {
        planName: '品质月付套餐',
        priceRmb: '¥30',
        billingCycle: '月付',
        trafficDisplay: '150 GB/月',
        line: '自研客户端优化线路',
      },
    ],
    positioning: '面向高码率影音与省心旗舰体验的自研生态高端机场',
    overview: [
      '浪网（WaveNet）是本站收录品牌中定位最高端的旗舰档位之一：品质月付套餐定价 ¥30/月，配备 150 GB/月流量，核心差异化在于「自研客户端 + 深度优化高带宽线路」的一体化体验。',
      '很多不熟悉代理配置的用户在面对第三方客户端的配置文件、分流规则和内核升级时容易感到繁琐；而浪网通过自研客户端打通节点调度与线路优化，既降低了上手门槛，又把高带宽输出作为主打卖点，非常适合预算充足、追求省心高质感体验的高码率 4K 视频与重度网络用户。',
    ],
    highlights: [
      '自研客户端生态：软硬件协同优化节点调度与一键连接，大幅减少折腾成本。',
      '高带宽输出导向：面向高码率 4K/HDR 流媒体、大带宽拉流与重度网络使用打造。',
      '30 元品质旗舰定位：更高客单价带来更严格的并发控制与带宽冗余保障。',
      '150 GB 品质配额：满足高频高清观影、跨国办公与重度冲浪的全方位需求。',
    ],
    specs: [
      { label: '核心定位', value: '高端旗舰 / 自研省心生态 / 高码率 4K 重度用户' },
      { label: '线路架构', value: '自研客户端优化线路（高带宽）' },
      { label: '起步资费', value: '¥30 / 月（150 GB/月，¥20/100GB）' },
      { label: '适配客户端', value: '官方自研客户端优先（具体第三方订阅兼容性以面板说明为准）' },
      { label: '推荐人群', value: '高码率 4K 影音发烧友、不愿折腾配置的高端省心用户' },
      { label: '建议策略', value: '先月付体验自研客户端与本地带宽上限，确认契合习惯后长期留用' },
    ],
    architectureAnalysis:
      '自研客户端优化线路的核心价值在于「端到端协同」：服务商可以在客户端层直接集成本地优选算法、智能分流策略与定制传输参数，相比通用第三方客户端的默认配置，能更快完成异常节点避让与高带宽并发拉流。配合 ¥30/月的旗舰定价模型，通道整体的单用户带宽裕量通常更具优势。',
    useCases: [
      {
        scene: '高码率 4K / HDR 流媒体发烧观影',
        level: '强烈推荐',
        detail: '高带宽输出减少缓冲与降画质情况，大屏与高刷设备观影体验非常爽快。',
      },
      {
        scene: '追求“一键连接、不折腾规则”的高端用户',
        level: '强烈推荐',
        detail: '自研客户端省去手动找订阅转换、配分流规则的麻烦，登录即用。',
      },
      {
        scene: '重度海外办公、素材浏览与 AI 工具',
        level: '强烈推荐',
        detail: '高带宽叠加低拥塞环境，图片库加载、视频会议与 AI 对话均表现出色。',
      },
      {
        scene: '高度定制化开源内核玩家或极低预算用户',
        level: '按需备选',
        detail: '若深度依赖自写 Mihomo/Sing-box 复杂规则或预算在 15 元以内，建议先确认订阅导出能力或看其他品牌。',
      },
    ],
    planAdvice:
      '品质月付 ¥30 含 150 GB 定位清晰，属于“花钱买省心与高带宽”的高端之选。下单前建议先查看官网支持的操作系统列表（Windows / macOS / iOS / Android）以及是否同时提供通用订阅链接，确认覆盖你手头的所有主力设备后再月付入手。',
    pros: [
      '自研客户端与优化线路深度结合，上手极简、体验一体化。',
      '高带宽输出面向高码率 4K 视频与重度网络用户，峰速表现有保障。',
      '30 元旗舰门槛有效控制用户密度，晚高峰体验更具质感。',
    ],
    cons: [
      '¥30/月的起步价是本站最高档位之一，不适合追求极致低价的用户。',
      '部分自研客户端生态在第三方小众设备（如特定软路由）上的灵活度需提前核实。',
    ],
    faqs: [
      {
        question: '浪网的自研客户端和普通 Clash 客户端有什么区别？',
        answer:
          '自研客户端通常内置了账号登录、一键加速、自动更新节点与预设智能分流，无需用户手动复制粘贴订阅链接或维护规则集，对不想折腾技术的用户非常友好。',
      },
      {
        question: '浪网适合看 4K 甚至更高码率的视频吗？',
        answer:
          '这正是浪网的核心卖点之一。其高带宽输出配合 150 GB/月配额，非常适合对画质和拖动流畅度要求高的流媒体用户。',
      },
      {
        question: '¥30 一个月值不值得升级？',
        answer:
          '如果你每天重度使用海外网络、看重高码率观影流畅度且希望彻底告别折腾配置，多出 10 元左右的预算换来省心旗舰体验是非常值得的；建议先单月体验做决定。',
      },
    ],
    relatedSlugs: ['civet', 'flashleap', 'invisible'],
    _source: 'https://jiediantuijian.shop/airport/wavenet/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'lingdong',
    name: '灵动云',
    initial: '动',
    logoUrl: '/images/logos/lingdong.png',
    lineSummary: '优化节点',
    summary: '主打省心均衡的优化节点配置，适合日常办公与轻度流媒体需求。',
    tags: ['优质机场', 'Trojan'],
    affUrl: 'https://varnexa.lingdongaff.com/#/?code=kd4yTgUr',
    plans: [
      {
        planName: '均衡月付套餐',
        priceRmb: '¥20',
        billingCycle: '月付',
        trafficDisplay: '100 GB/月',
        line: '优化节点',
      },
    ],
    positioning: 'Trojan 协议友好、省心均衡的日常办公优质机场',
    overview: [
      '灵动云以「省心、均衡、协议伪装自然」为鲜明特点，均衡月付套餐定价 ¥20/月，提供 100 GB/月流量与优化节点配置，并重点支持成熟的 Trojan 协议生态。对于不追求花哨噱头、只希望日常办公、查资料与轻度流媒体长期稳定在线的用户来说，灵动云提供了一种克制而可靠的选择。',
      '在复杂网络环境下，Trojan 协议凭借标准 TLS 加密特征与良好的客户端兼容性，一直深受注重隐私与连接稳健性的用户青睐。灵动云将 20 元档预算集中在优化节点维护与日常可用性上，开箱即可获得顺滑的网页浏览与办公体验。',
    ],
    highlights: [
      'Trojan 协议友好：采用成熟 TLS 伪装特征，连接隐蔽性与长期抗干扰能力表现稳健。',
      '省心均衡配置：面向日常办公、学习与轻度流媒体，节点结构清爽易选。',
      '全平台高兼容：Trojan 几乎被所有主流代理客户端原生支持，导入即用无门槛。',
      '克制配额控载：20 元 / 100 GB 结构有助于避免大流量滥用，保障常规访问品质。',
    ],
    specs: [
      { label: '核心定位', value: '优质机场 / Trojan 省心日常办公主力' },
      { label: '线路架构', value: '优化节点（支持 Trojan 协议）' },
      { label: '起步资费', value: '¥20 / 月（100 GB/月，¥20/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、V2rayN、Sing-box' },
      { label: '推荐人群', value: '日常办公人士、偏好 Trojan 协议用户、轻度流媒体观影者' },
      { label: '建议策略', value: '开启 Rule 分流作为日常办公主力，定期更新订阅获取最新优化节点' },
    ],
    architectureAnalysis:
      '灵动云采用优化节点架构并依托 Trojan 协议传输。Trojan 通过将代理流量封装在标准 HTTPS/TLS 通道内，在特征识别与长连接维持上具备天然优势，且客户端加解密开销极低，对手机端续航和老旧设备同样友好。配合服务商的路由优化与 100 GB 均衡配额，在日常办公、邮件与轻中度影音场景下能够提供平稳的在线表现。',
    useCases: [
      {
        scene: '日常办公、海外邮件与网页资料检索',
        level: '强烈推荐',
        detail: 'Trojan 长连接稳健、握手迅速，白天办公期间浏览文档与云端协作工具顺畅省心。',
      },
      {
        scene: '移动端通勤使用（手机 / 平板）',
        level: '强烈推荐',
        detail: '协议开销低、切换 Wi-Fi 与 5G 网络重连快，非常适合手机端常驻开启。',
      },
      {
        scene: '轻度流媒体观看与 AI 对话工具',
        level: '表现均衡',
        detail: '100 GB 足以满足每天适度观看 1080P 视频以及高频使用 AI 助手的需求。',
      },
      {
        scene: '重度 4K 追剧或大体积资源下载',
        level: '按需备选',
        detail: '100 GB 偏轻量均衡，重度视频与下载用户建议评估 150–200 GB 以上套餐。',
      },
    ],
    planAdvice:
      '均衡月付 ¥20 含 100 GB 非常适合偏好 Trojan 协议、日常以办公学习与轻度影音为主的用户。建议开启客户端的「订阅自动更新」与「规则分流」，即可做到几乎零维护的日常省心使用。',
    pros: [
      '支持成熟的 Trojan 协议，隐蔽性、稳定性与客户端兼容性俱佳。',
      '节点结构清爽均衡，面向日常办公与移动端使用体验友好。',
      '20 元 / 100 GB 配额有助于维持整体通道健康度。',
    ],
    cons: [
      '同在 ¥20 档位中，100 GB 流量略小于暮光网络（120 GB）、全球云（120 GB）和大佬云（¥18 / 180 GB）。',
      '非纯 IPLC/IEPL 旗舰定位，对极致低延迟外服联机有刚需的用户可对比闪跃。',
    ],
    faqs: [
      {
        question: 'Trojan 协议相比传统协议有什么好处？',
        answer:
          'Trojan 直接复用标准 TLS 加密握手，流量特征与正常 HTTPS 网站高度一致，在复杂网络环境下的连接稳定性、抗干扰能力以及移动设备省电表现都非常优秀。',
      },
      {
        question: '灵动云和全球云都是 ¥20，主要区别在哪？',
        answer:
          '灵动云（100 GB）突出 Trojan 协议与省心日常办公体验；全球云（120 GB）突出深度中转优化与稍大的月度流量配额，更照顾多一点流媒体观看需求。',
      },
      {
        question: '手机上用什么软件连接灵动云最方便？',
        answer:
          'iOS 端推荐使用 Shadowrocket 或 Stash，Android 端推荐使用 FlClash 或 Clash Meta for Android，均原生完美支持 Trojan 订阅。',
      },
    ],
    relatedSlugs: ['globalcloud', 'twilight', 'wuyou'],
    _source: 'https://jiediantuijian.shop/airport/lingdongcloud/',
    _checkedAt: '2026-12-10',
  },
  {
    slug: 'globalcloud',
    name: '全球云',
    initial: '全',
    logoUrl: '/images/logos/globalcloud.png',
    lineSummary: '中转优化',
    summary: '深度优化中转架构搭配 120 GB/月均衡流量，适合日常网页与流媒体观看。',
    tags: ['优质机场', '中转优化'],
    affUrl: 'https://sswdh.gcvipaff.com/#/?code=8N1mSmYo',
    plans: [
      {
        planName: '经典月付套餐',
        priceRmb: '¥20',
        billingCycle: '月付',
        trafficDisplay: '120 GB/月',
        line: '中转优化',
      },
    ],
    positioning: '深度优化中转架构的 20 元档稳健全能日常主力',
    overview: [
      '全球云（GlobalCloud）在 20 元优质机场档位中主打「深度中转优化 + 120 GB 均衡流量」的经典路线。其经典月付套餐定价 ¥20/月，面向需要覆盖全球多地区节点、同时兼顾日常网页浏览、海外资讯与高清流媒体观看的主流个人用户。',
      '相比廉价单线直连机场，全球云通过多入口中转优化改善国内三网用户的跨运营商接入瓶颈；120 GB/月的经典配额则精准落在个人全月日常上网与影音消费的舒适区间内，整体表现稳健均衡。',
    ],
    highlights: [
      '深度中转优化：针对国内电信、联通、移动三网接入优化首跳路由，降低跨网丢包。',
      '120 GB 经典配额：日常网页、社交、办公与高清视频观看一站覆盖，不紧不溢。',
      '20 元档稳健定价：在价格可控的前提下维持更健康的中转带宽质量。',
      '流媒体与浏览兼修：适合作为每天高频打开的综合型日常上网主力。',
    ],
    specs: [
      { label: '核心定位', value: '优质机场 / 深度中转日常全能主力' },
      { label: '线路架构', value: '深度中转优化架构' },
      { label: '起步资费', value: '¥20 / 月（120 GB/月，约 ¥16.7/100GB）' },
      { label: '适配客户端', value: 'Clash Verge Rev / Mihomo、Shadowrocket、V2rayN、Sing-box' },
      { label: '推荐人群', value: '日常网页与流媒体用户、三网通用个人主力订阅者' },
      { label: '建议策略', value: '开启客户端自动测速优选近岸节点，先月付验证本地晚高峰带宽' },
    ],
    architectureAnalysis:
      '中转优化架构的核心在于“国内优质入口接管 + 国际段路由调优”。用户流量首先高速接入离本地宽带更近、跨网互联更好的国内中转节点，再由中转机房通过优化后的国际出口转发至海外落地节点。相比普通直连，这种方案能显著改善移动、联通或偏远地区宽带的直连丢包与高延迟痛点，在合理成本下提供顺畅的网页与流媒体体验。',
    useCases: [
      {
        scene: '日常海外网页浏览、新闻与社交媒体',
        level: '强烈推荐',
        detail: '多地区中转优化保证图文加载迅速，刷 X、Instagram、Reddit 与海外资讯丝滑流畅。',
      },
      {
        scene: '日常高清流媒体观看（YouTube 1080P/4K）',
        level: '强烈推荐',
        detail: '120 GB 配额配合优化中转带宽，能够从容应对日常下班后的视频娱乐需求。',
      },
      {
        scene: '常规远程办公与 AI 辅助工具',
        level: '表现均衡',
        detail: '资料查阅、云端文档与主流 AI 助手均可胜任，建议按需指定日/新/美落地节点。',
      },
      {
        scene: '极端晚高峰低抖动竞技或企业级专线刚需',
        level: '按需备选',
        detail: '若对纯专线低抖动有硬性要求，可横向对比闪跃（IPLC 纯专线）或隐形人（IEPL 纯专线）。',
      },
    ],
    planAdvice:
      '经典月付 ¥20 含 120 GB 是一套四平八稳的日常主力配置。由于不同省市运营商对中转入口的路由存在细微差异，建议首次购买 1 个月并在早晚不同时段测试香港、日本、新加坡、美国四组常用节点，挑选最贴合自家宽带的分组固定使用。',
    pros: [
      '深度中转优化对电信/联通/移动三网兼容性较好，上手即用。',
      '¥20/120 GB 属于标准舒适档位，兼顾网页浏览与流媒体观看。',
      '定位均衡全能，适合大多数没有极端特殊要求的日常个人用户。',
    ],
    cons: [
      '中转架构在极端国际链路波动时段的表现仍略逊于高成本 IPLC/IEPL 纯专线。',
      '在 ¥18–20 价位区间面临暮光网络、跨界、大佬云等强劲竞品，建议结合实测择优。',
    ],
    faqs: [
      {
        question: '中转优化和专线（IPLC/IEPL）最大的区别是什么？',
        answer:
          '中转优化走的是优质公网入口与优化国际路由，性价比高、覆盖地区广；专线则走运营商私有通道，晚高峰抗拥塞与低抖动极限表现更强。日常网页与常规视频两者体验都很不错。',
      },
      {
        question: '全球云 120 GB 流量适合每天看 YouTube 吗？',
        answer:
          '非常适合。每天看 1–2 小时 1080P 视频加上日常上网，每月大约消耗 60–100 GB，120 GB 能留出不错的余量。',
      },
      {
        question: '如果家里是移动宽带，用全球云合适吗？',
        answer:
          '中转优化对移动宽带通常比普通直连友好得多，因为国内入口会帮用户规避移动直连海外出口的绕路问题；具体速度仍建议先月付 1 个月实测为准。',
      },
    ],
    relatedSlugs: ['twilight', 'lingdong', 'dalaocloud'],
    _source: 'https://jiediantuijian.shop/airport/quanqiuyun/',
    _checkedAt: '2026-12-10',
  },
];
