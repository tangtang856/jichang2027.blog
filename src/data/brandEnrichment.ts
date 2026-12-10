export interface BrandTdk {
  title: string;
  description: string;
  keywords: string;
}

export interface BrandNodeCoverage {
  regions: string[];
  entryArch: string;
  protocols: string;
  unlockAndAi: string;
  multiplierNote: string;
}

export interface BrandSpeedRow {
  region: string;
  lineType: string;
  latencyRef: string;
  peakStability: string;
  throughputRef: string;
  scenarioFit: string;
}

export interface BrandSpeedMetrics {
  testNote: string;
  ispSummary: string;
  rows: BrandSpeedRow[];
}

export interface BrandExtraMeta {
  tdk: BrandTdk;
  nodeCoverage: BrandNodeCoverage;
  speedMetrics: BrandSpeedMetrics;
}

export const BRAND_EXTRA_META: Record<string, BrandExtraMeta> = {
  breezenet: {
    tdk: {
      title: '微风网络 (Breezenet) 怎么样？¥8/200GB IEPL/IPLC 套餐价格、节点分布与晚高峰测速评测',
      description: '微风网络（Breezenet）深度评测：起步月付 ¥8 享 200 GB/月大流量（约 ¥4/100GB），搭载 IEPL/IPLC 专线架构。汇总港日新美节点覆盖、三网晚高峰延迟与 4K 流媒体/AI 工具实测参考。',
      keywords: '微风网络,Breezenet,微风网络机场,微风网络测速,微风网络套餐价格,8元200GB机场,IEPL性价比机场,2027大流量机场推荐',
    },
    nodeCoverage: {
      regions: ['香港（近岸主力）', '日本（东京/大阪）', '新加坡（AI/亚太枢纽）', '台湾（繁中流媒体）', '美国（西海岸大带宽）'],
      entryArch: '国内多线入口 + IEPL / IPLC 专线通道混合承载，兼顾三网接入与大流量吞吐',
      protocols: 'Clash / Mihomo 通用订阅、Shadowsocks / Trojan 等主流客户端协议全平台兼容',
      unlockAndAi: 'YouTube 1080P/4K 顺畅播放；ChatGPT、Claude 等 AI 工具建议在规则中指定日本、新加坡或美西节点',
      multiplierNote: '入门月付 200 GB 配额宽裕，日常建议优先选择 1x 基础倍率节点以最大化有效流量',
    },
    speedMetrics: {
      testNote: '以下指标基于 IEPL/IPLC 入门大流量架构在常规百兆–千兆家庭宽带及晚高峰（20:00–23:30）的综合参考评估，实际速率因本地宽带与节点实时在线率而异，建议先月付实测。',
      ispSummary: '电信：多线入口直连较稳 ｜ 联通：近岸港日延迟优秀 ｜ 移动：专线通道显著改善直连丢包',
      rows: [
        { region: '香港节点', lineType: 'IEPL / IPLC 专线', latencyRef: '38–62 ms', peakStability: '良好（偶有高峰负载波动）', throughputRef: '满足 1080P60 / 4K 起播', scenarioFit: '网页检索、GitHub、日常高速冲浪' },
        { region: '日本节点', lineType: 'IEPL / IPLC 专线', latencyRef: '60–88 ms', peakStability: '稳定', throughputRef: '高码率高清流畅', scenarioFit: 'AI 工具对话、动漫流媒体、技术文档' },
        { region: '新加坡节点', lineType: 'IEPL / IPLC 专线', latencyRef: '72–102 ms', peakStability: '稳定', throughputRef: '均衡大带宽', scenarioFit: 'ChatGPT / Claude 稳定分流、东南亚业务' },
        { region: '台湾节点', lineType: '专线优化', latencyRef: '48–75 ms', peakStability: '良好', throughputRef: '1080P/4K 顺畅', scenarioFit: '繁中流媒体与亚太资讯浏览' },
        { region: '美国西海岸', lineType: '跨境优化通道', latencyRef: '150–195 ms', peakStability: '中等偏稳', throughputRef: '适合大流量持续传输', scenarioFit: '美区 AI 账号、常规资料下载与美区站点' },
      ],
    },
  },
  twilight: {
    tdk: {
      title: '暮光网络机场深度评测：¥20/120GB 专线节点价格表、4K 影音测速与稳定度分析',
      description: '全面解析暮光网络机场：基础月付 ¥20 提供 120 GB/月流量与稳定专线节点架构。详解港日新美节点延迟参考、晚高峰 YouTube 4K 播放吞吐表现及白领办公选购建议。',
      keywords: '暮光网络,暮光网络机场,暮光网络测速,暮光网络套餐,20元专线机场,4K流媒体机场,优质稳定机场推荐,2027机场评测',
    },
    nodeCoverage: {
      regions: ['香港（低延迟专线）', '日本（4K 影音与办公）', '新加坡（亚太专线）', '台湾（流媒体补充）', '美国（欧美服务接入）'],
      entryArch: '全链路专线节点架构，国内多线 BGP 入口汇聚，重点保障晚高峰长连接与视频拉流稳定性',
      protocols: '支持 Mihomo / Clash Verge Rev、Shadowrocket、Surge、Sing-box 等全平台主流客户端',
      unlockAndAi: '面向 YouTube 4K、主流流媒体及日常办公 SaaS 优化；日/新/美节点适配常见 AI 工具',
      multiplierNote: '20 元 120 GB 属于标准优质主力配额，开启客户端规则分流（Rule）可避免国内流量误扣',
    },
    speedMetrics: {
      testNote: '参考数据基于 20 元档专线架构在日常办公及晚高峰（20:00–23:30）的典型表现整理，实际体验请以月付后本地实测为准。',
      ispSummary: '电信：晚高峰抗抖动良好 ｜ 联通：三网综合延迟表现均衡 ｜ 移动：多线入口接入顺畅',
      rows: [
        { region: '香港专线', lineType: '专线节点', latencyRef: '35–52 ms', peakStability: '高稳（低丢包）', throughputRef: '4K 视频拖动缓冲快', scenarioFit: '白天远程办公、云协作、高速网页加载' },
        { region: '日本专线', lineType: '专线节点', latencyRef: '56–78 ms', peakStability: '高稳', throughputRef: '4K60 帧稳定输出', scenarioFit: 'YouTube 4K 观影、AI 工具、开发者检索' },
        { region: '新加坡专线', lineType: '专线节点', latencyRef: '68–92 ms', peakStability: '稳定', throughputRef: '高码率流媒体友好', scenarioFit: 'AI 生产力、海外 SaaS 平台、亚太协作' },
        { region: '台湾节点', lineType: '专线节点', latencyRef: '45–68 ms', peakStability: '稳定', throughputRef: '高清流媒体流畅', scenarioFit: '繁中内容平台与备用近岸分流' },
        { region: '美国节点', lineType: '专线优化', latencyRef: '145–182 ms', peakStability: '良好', throughputRef: '稳定长连接传输', scenarioFit: '美区流媒体与海外开发文档/服务' },
      ],
    },
  },
  flycat: {
    tdk: {
      title: '飞猫云机场评测与测速：¥7/150GB 学生入门套餐、多线中转/IEPL 节点与优惠指南',
      description: '飞猫云机场最新档案：月付 ¥7 起享 150 GB/月流量（约 ¥4.7/100GB），融合 IEPL/IPLC 与优质中转多线调度。查看节点地区分布、晚高峰速度参考、倍率提示与学生党选购策略。',
      keywords: '飞猫云,飞猫云机场,飞猫云测速,飞猫云优惠码,7元150GB机场,学生党便宜机场,IEPL中转混合机场,高性价比机场',
    },
    nodeCoverage: {
      regions: ['香港（中转+专线分层）', '日本（多线调度）', '新加坡（亚太中转/专线）', '台湾（日常浏览）', '美国（大流量下载与美区）'],
      entryArch: 'IEPL / IPLC 专线与优质骨干中转分层混合调度，不同场景可按倍率灵活切换',
      protocols: '原生适配 Clash / Mihomo、Shadowrocket、v2rayN、FlClash 等主流免费与付费客户端',
      unlockAndAi: '常规 1080P/4K 流媒体与学习网课顺畅；AI 平台建议挑选日/新/美非拥堵节点',
      multiplierNote: '混合架构不同分组可能存在倍率差异，下载与刷视频建议优先使用 1x 优质中转节点',
    },
    speedMetrics: {
      testNote: '以下为飞猫云混合调度架构在常规宽带下的分区域测速参考；结账优惠码与节点倍率以官网面板实时显示为准。',
      ispSummary: '电信：多线入口覆盖广 ｜ 联通：中转与专线切换灵活 ｜ 移动：优选入口明显优于公网直连',
      rows: [
        { region: '香港节点', lineType: 'IEPL / 优质中转', latencyRef: '40–68 ms', peakStability: '良好（建议选空闲分组）', throughputRef: '1080P/4K 日常流畅', scenarioFit: '学生查文献、网页秒开、备用高速通道' },
        { region: '日本节点', lineType: 'IEPL / 优质中转', latencyRef: '62–92 ms', peakStability: '稳定', throughputRef: '公开课与高清视频流畅', scenarioFit: 'YouTube 教程、AI 工具、开发文档' },
        { region: '新加坡节点', lineType: 'IPLC / 优质中转', latencyRef: '75–108 ms', peakStability: '良好', throughputRef: '均衡带宽表现', scenarioFit: 'ChatGPT 分流、亚太网站访问' },
        { region: '台湾节点', lineType: '优质中转', latencyRef: '52–82 ms', peakStability: '中等偏稳', throughputRef: '1080P 流畅', scenarioFit: '常规流媒体与分流备选' },
        { region: '美国节点', lineType: '优质中转', latencyRef: '155–205 ms', peakStability: '中等偏稳', throughputRef: '适合大流量下载与缓存', scenarioFit: '软件镜像下载、美区学术资源' },
      ],
    },
  },
  dalaocloud: {
    tdk: {
      title: '大佬云机场怎么样？¥18/180GB 骨干中转专线套餐、跨境节点分布与测速评估',
      description: '大佬云机场专业评测：主力月付 ¥18 含 180 GB/月大流量（¥10/100GB），采用优质骨干中转与专线混合架构。涵盖香港/日本/新加坡/美西节点延迟测速参考、跨境电商办公与 4K 影音表现。',
      keywords: '大佬云,大佬云机场,大佬云测速,大佬云套餐价格,18元180GB机场,跨境办公机场,大流量优质机场,骨干中转专线',
    },
    nodeCoverage: {
      regions: ['香港（骨干+专线主力）', '日本（东京高带宽）', '新加坡（跨境业务枢纽）', '台湾（亚太补充）', '美国（美西大带宽/跨境）', '欧洲（英/德常规覆盖）'],
      entryArch: '国内优质骨干网多线入口 + 跨境专线协同，兼顾三网低延迟首跳与大流量持续吞吐',
      protocols: '全平台支持 Clash Verge Rev / Mihomo、Shadowrocket、Surge、v2rayN 等标准订阅协议',
      unlockAndAi: '高码率 4K 视频、海外社媒素材库与主流 AI 工具表现均衡，支持按地区固定分流',
      multiplierNote: '¥18/180 GB 单位流量仅 ¥10/100GB，在中端优质机场中流量冗余极为突出',
    },
    speedMetrics: {
      testNote: '以下指标基于大佬云骨干中转与专线架构在常规宽带晚高峰（20:00–23:30）的综合评估，实际体验请结合本地运营商月付验证。',
      ispSummary: '电信：骨干入口首跳低延迟 ｜ 联通：跨境大带宽吞吐出色 ｜ 移动：多线接入有效缓解跨网抖动',
      rows: [
        { region: '香港节点', lineType: '骨干中转 / 专线', latencyRef: '36–55 ms', peakStability: '高稳', throughputRef: '高码率 4K 流畅拉流', scenarioFit: '跨境后台、高频社媒、即时通讯' },
        { region: '日本节点', lineType: '骨干中转 / 专线', latencyRef: '58–82 ms', peakStability: '高稳', throughputRef: '大带宽稳定输出', scenarioFit: '高码率视频、AI 工作流、代码拉取' },
        { region: '新加坡节点', lineType: '专线优化', latencyRef: '70–95 ms', peakStability: '稳定', throughputRef: '多任务并发平稳', scenarioFit: '东南亚跨境运营、AI 平台固定分流' },
        { region: '美国西海岸', lineType: '骨干中转', latencyRef: '142–178 ms', peakStability: '稳定', throughputRef: '大体积素材同步友好', scenarioFit: '美区电商选品、云端素材下载、AI 访问' },
        { region: '欧洲节点', lineType: '骨干优化', latencyRef: '175–225 ms', peakStability: '良好', throughputRef: '常规办公与检索流畅', scenarioFit: '欧洲站点访问与跨区业务协作' },
      ],
    },
  },
  wuyou: {
    tdk: {
      title: '无忧连接 (Wuyou) 机场评测：¥19/100GB IPLC 专线价格、节点延迟测速与办公体验',
      description: '无忧（无忧连接）机场深度档案：20 元以内（¥19/月含 100 GB）直通 IPLC 国际私有专线，专为轻中度办公学习与稳定日常访问打造。附港日新美 IPLC 节点延迟参考与选购建议。',
      keywords: '无忧机场,无忧连接,Wuyou Link,无忧机场测速,19元IPLC机场,IPLC专线入门,轻中度办公机场,稳定机场推荐',
    },
    nodeCoverage: {
      regions: ['香港（IPLC 低延迟主力）', '日本（IPLC 专线）', '新加坡（IPLC 专线）', '台湾（近岸专线）', '美国（美西优化落地）'],
      entryArch: 'IPLC 国际私有租用专线通道，点对点穿透公网国际出口拥堵段，强调连接稳定与低丢包',
      protocols: '兼容 Clash Verge Rev / Mihomo、Shadowrocket、Surge、Sing-box 等全平台主流客户端',
      unlockAndAi: '文字办公、云端 SaaS、ChatGPT / Claude 交互极度顺滑；支持常规高清流媒体观看',
      multiplierNote: '100 GB/月配额克制控载，搭配 Rule 规则分流可让轻中度办公学习用户整月无忧',
    },
    speedMetrics: {
      testNote: '以下指标基于 IPLC 专线在 20 元以内紧凑配额模型下的晚高峰（20:00–23:30）参考表现，建议先月付 1 个月实测本地宽带延迟。',
      ispSummary: '电信：IPLC 通道晚高峰丢包极低 ｜ 联通：近岸响应敏锐 ｜ 移动：彻底避开公网出口拥堵',
      rows: [
        { region: '香港 IPLC', lineType: 'IPLC 专线', latencyRef: '32–50 ms', peakStability: '很高（抗干扰强）', throughputRef: '网页秒开、1080P/4K 顺畅', scenarioFit: '日常办公、云端文档、低延迟交互' },
        { region: '日本 IPLC', lineType: 'IPLC 专线', latencyRef: '55–76 ms', peakStability: '很高', throughputRef: '稳定中高速输出', scenarioFit: 'AI 对话工具、GitHub、学术与技术检索' },
        { region: '新加坡 IPLC', lineType: 'IPLC 专线', latencyRef: '66–90 ms', peakStability: '高稳', throughputRef: '长连接不易断流', scenarioFit: 'Claude / OpenAI 专属分流、海外邮件' },
        { region: '台湾节点', lineType: 'IPLC 专线', latencyRef: '44–65 ms', peakStability: '高稳', throughputRef: '常规高清视频流畅', scenarioFit: '繁中内容平台与备用近岸节点' },
        { region: '美国西海岸', lineType: 'IPLC 跨境优化', latencyRef: '140–175 ms', peakStability: '稳定', throughputRef: '稳定办公与工具访问', scenarioFit: '美区 AI 与海外开发工具平台' },
      ],
    },
  },
  civet: {
    tdk: {
      title: '灵猫机场怎么样？¥25/150GB 高端 IPLC 专线套餐、4K 流媒体测速与白领评测',
      description: '灵猫机场全面评测：月付 ¥25 享 150 GB/月流量与高端 IPLC 专线承载，兼顾都市白领远程办公与晚高峰 4K 流媒体观影。查看各地区节点覆盖、三网测速参考与竞品横评。',
      keywords: '灵猫机场,灵猫IPLC,灵猫机场测速,灵猫套餐价格,25元IPLC机场,4K流媒体专线机场,高端白领机场,2027高端机场推荐',
    },
    nodeCoverage: {
      regions: ['香港（IPLC 主力集群）', '日本（东京/大阪 IPLC）', '新加坡（IPLC 高速节点）', '台湾（流媒体解锁优化）', '美国（美西高带宽）', '英国/欧洲（商务补充）'],
      entryArch: '高端 IPLC 国际专线骨干传输，配合充足单节点带宽冗余，保障全天候均衡速率曲线',
      protocols: '支持 Clash Verge Rev / Mihomo、Surge、Stash、Shadowrocket 与软路由 OpenClash',
      unlockAndAi: '面向 YouTube 4K、Netflix / Disney+ 等流媒体及主流 AI 工具全面优化，适合大屏与多端',
      multiplierNote: '150 GB/月配额兼顾白天办公与夜间 4K 影音，单 GB 成本在高端 IPLC 阵营中表现均衡',
    },
    speedMetrics: {
      testNote: '以下指标为 25 元高端 IPLC 专线档位在常规千兆/百兆宽带晚高峰（20:00–23:30）的综合参考评估，实际解锁与速率以实测为准。',
      ispSummary: '电信：晚高峰 4K 拉流平稳 ｜ 联通：低延迟高带宽兼得 ｜ 移动：BGP 入口转 IPLC 体验一致',
      rows: [
        { region: '香港 IPLC', lineType: 'IPLC 专线', latencyRef: '30–48 ms', peakStability: '极高', throughputRef: '4K60 帧秒开无缓冲', scenarioFit: '白领办公、视频会议、高速大屏观影' },
        { region: '日本 IPLC', lineType: 'IPLC 专线', latencyRef: '52–72 ms', peakStability: '极高', throughputRef: '高码率流媒体稳定', scenarioFit: 'Netflix / YouTube 4K、AI 生产力工具' },
        { region: '新加坡 IPLC', lineType: 'IPLC 专线', latencyRef: '64–86 ms', peakStability: '高稳', throughputRef: '均衡高吞吐', scenarioFit: 'AI 平台固定节点、跨国 SaaS 协作' },
        { region: '台湾 IPLC', lineType: 'IPLC 专线', latencyRef: '42–62 ms', peakStability: '高稳', throughputRef: '4K 剧集流畅播放', scenarioFit: '港台地区限定流媒体与亚太业务' },
        { region: '美国西海岸', lineType: 'IPLC 专线优化', latencyRef: '138–168 ms', peakStability: '高稳', throughputRef: '高清流媒体与稳定交互', scenarioFit: '美区流媒体、ChatGPT/Claude 与开发服务' },
      ],
    },
  },
  flashleap: {
    tdk: {
      title: '闪跃 (FlashLeap) 机场评测：¥24/150GB IPLC 纯专线低延迟测速、外服联机与抗抖动解析',
      description: '闪跃（FlashLeap）机场深度档案：¥24/月含 150 GB 流量，全线采用 IPLC 纯专线架构，专注低延迟、低抖动与晚高峰稳定传输。附港日新美纯专线延迟评估与外服联机/开发者配置建议。',
      keywords: '闪跃机场,FlashLeap,闪跃测速,IPLC纯专线机场,低延迟外服联机机场,抗晚高峰抖动机场,24元150GB机场,高端纯专线',
    },
    nodeCoverage: {
      regions: ['香港（IPLC 纯专线低延迟）', '日本（东京/大阪游戏与开发优化）', '新加坡（亚太低抖动专线）', '台湾（近岸纯专线）', '韩国（低延迟补充）', '美国（美西纯专线优化）'],
      entryArch: '全节点 IPLC 纯专线传输，无低价公网中转混充，重点压低端到端 RTT 与晚高峰抖动（Jitter）',
      protocols: '完美适配 Mihomo / Clash Verge Rev、Sing-box、Surge 与 Shadowrocket，支持 TUN 模式与 UDP 转发',
      unlockAndAi: '对 SSH 终端、Discord/Zoom 实时语音、外服联机与 4K 流媒体/AI 均表现优异',
      multiplierNote: '¥24/150 GB（¥16/100GB）在纯专线高端阵营中性价比突出，建议专注用于高实时性主力场景',
    },
    speedMetrics: {
      testNote: '以下延迟与抖动评估基于 IPLC 纯专线架构特性在晚高峰（20:00–23:30）的典型表现，外服联机请开启 TUN/UDP 并先月付实测本地路由。',
      ispSummary: '电信：晚高峰低抖动优势显著 ｜ 联通：近岸港日韩极低延迟 ｜ 移动：专线入口规避跨网高丢包',
      rows: [
        { region: '香港纯专线', lineType: 'IPLC 纯专线', latencyRef: '28–45 ms', peakStability: '极高（低抖动）', throughputRef: '高并发低丢包、4K 秒开', scenarioFit: 'SSH 远程开发、实时会议、亚服低延迟' },
        { region: '日本纯专线', lineType: 'IPLC 纯专线', latencyRef: '50–68 ms', peakStability: '极高（抖动 <5ms）', throughputRef: '高速稳定输出', scenarioFit: '日服外服联机、AI 工具、4K 流媒体' },
        { region: '新加坡纯专线', lineType: 'IPLC 纯专线', latencyRef: '62–82 ms', peakStability: '极高', throughputRef: '长连接稳如磐石', scenarioFit: '东南亚外服、Claude/ChatGPT 稳定访问' },
        { region: '韩国/台湾专线', lineType: 'IPLC 纯专线', latencyRef: '42–65 ms', peakStability: '高稳', throughputRef: '低丢包流畅交互', scenarioFit: '韩服/台服游戏、区域流媒体解锁' },
        { region: '美国西海岸', lineType: 'IPLC 纯专线', latencyRef: '135–165 ms', peakStability: '高稳', throughputRef: '跨洋稳定高吞吐', scenarioFit: '美区服务、跨国语音协作、开发镜像' },
      ],
    },
  },
  firefly: {
    tdk: {
      title: '萤火虫 (Firefly) 机场评测：¥8/60GB 轻量月付套餐、节点速度参考与资料检索体验',
      description: '萤火虫（Firefly）机场档案与评测：¥8/月提供 60 GB/月轻量配额与优质优化线路，克制配额控载减少拥堵，专为学术文献检索、AI 文本对话与低预算轻度用户打造。',
      keywords: '萤火虫机场,Firefly机场,萤火虫测速,8元60GB机场,轻量机场推荐,便宜资料检索机场,低预算备用机场',
    },
    nodeCoverage: {
      regions: ['香港（轻快检索主力）', '日本（AI 与学术友好）', '新加坡（稳定亚太节点）', '台湾（日常浏览）', '美国（美区资料与 AI）'],
      entryArch: '优质优化线路架构，通过 60 GB 轻量配额天然过滤重度挂机下载流量，维持高频小包请求流畅度',
      protocols: '标准 Clash / Mihomo、Shadowrocket、v2rayN 全平台导入即用，无需复杂配置',
      unlockAndAi: 'Google Scholar、GitHub、ChatGPT/Claude 纯文本交互极省流量；支持轻度 720P/1080P 视频',
      multiplierNote: '60 GB 轻量配额务必配合「规则分流（Rule）」模式使用，避免国内大流量应用误耗额度',
    },
    speedMetrics: {
      testNote: '以下指标基于轻量优化线路在常规网页检索、AI 对话与轻度视频场景下的参考表现，适合先月付 8 元实测本地宽带体验。',
      ispSummary: '电信：日常网页与检索轻快 ｜ 联通：近岸节点延迟适中 ｜ 移动：优化线路明显优于直连',
      rows: [
        { region: '香港节点', lineType: '优质优化线路', latencyRef: '42–68 ms', peakStability: '良好', throughputRef: '网页与 PDF 文献秒加载', scenarioFit: 'Google 检索、学术资料、日常图文社交' },
        { region: '日本节点', lineType: '优质优化线路', latencyRef: '65–95 ms', peakStability: '良好', throughputRef: '流畅支持 AI 流式响应', scenarioFit: 'ChatGPT / Claude 对话、技术文档阅读' },
        { region: '新加坡节点', lineType: '优质优化线路', latencyRef: '76–108 ms', peakStability: '良好', throughputRef: '常规 1080P 视频可看', scenarioFit: 'AI 工具分流、海外新闻资讯' },
        { region: '台湾节点', lineType: '优质优化线路', latencyRef: '55–85 ms', peakStability: '中等偏稳', throughputRef: '轻度视频与网页顺畅', scenarioFit: '日常网页备选节点' },
        { region: '美国节点', lineType: '优质优化线路', latencyRef: '158–208 ms', peakStability: '中等偏稳', throughputRef: '文字与文档检索稳定', scenarioFit: '美区学术库、AI 备用节点' },
      ],
    },
  },
  kuajie: {
    tdk: {
      title: '跨界机场深度评测：¥20/120GB 全专线架构套餐、跨境办公节点覆盖与测速分析',
      description: '跨界机场专业档案：¥20/月含 120 GB/月流量，采用全节点统一专线架构，消除混合线路体验落差。汇总香港/日本/新加坡/美西节点延迟参考、跨境电商与轻量团队协作表现。',
      keywords: '跨界机场,跨界全专线,跨界机场测速,跨界套餐价格,20元全专线机场,跨境电商办公机场,多设备协同机场',
    },
    nodeCoverage: {
      regions: ['香港（全专线办公主力）', '日本（东京全专线）', '新加坡（跨境商业枢纽）', '台湾（亚太全专线）', '美国（美西跨境专线）', '欧洲（英国/德国覆盖）'],
      entryArch: '全专线架构，所有主力落地节点前端统一经由专用跨境链路接入，保障跨地区切换时体验一致性',
      protocols: '支持 Clash Verge Rev / Mihomo、Shadowrocket、Surge、Sing-box 等办公全平台客户端',
      unlockAndAi: '针对海外邮箱、ERP/独立站后台、WhatsApp/Telegram、云文档与 AI 工具长连接优化',
      multiplierNote: '20 元 120 GB 全专线定位清晰，建议为跨境办公平台配置固定地区策略组避免频繁跳区',
    },
    speedMetrics: {
      testNote: '以下指标基于全专线架构在工作日白天高频办公与晚高峰（20:00–23:30）并发场景的参考评估，实际请以本地宽带月付测试为准。',
      ispSummary: '电信：全专线长连接不掉线 ｜ 联通：跨地区节点延迟均衡 ｜ 移动：三网专线入口接入稳定',
      rows: [
        { region: '香港全专线', lineType: '全专线架构', latencyRef: '34–52 ms', peakStability: '高稳', throughputRef: '多标签后台并发响应快', scenarioFit: '外贸沟通、海外邮箱、日常高速办公' },
        { region: '日本全专线', lineType: '全专线架构', latencyRef: '55–78 ms', peakStability: '高稳', throughputRef: '云协作与高清视频流畅', scenarioFit: 'AI 工具、日亚/跨境业务、远程文档' },
        { region: '新加坡全专线', lineType: '全专线架构', latencyRef: '68–92 ms', peakStability: '高稳', throughputRef: '稳定持续吞吐', scenarioFit: '东南亚跨境电商、海外 SaaS 后台' },
        { region: '美国全专线', lineType: '全专线架构', latencyRef: '142–175 ms', peakStability: '稳定', throughputRef: '跨洋业务访问平稳', scenarioFit: '欧美跨境选品、独立站运营、美区 AI' },
        { region: '欧洲全专线', lineType: '全专线架构', latencyRef: '170–215 ms', peakStability: '稳定', throughputRef: '常规办公与后台流畅', scenarioFit: '欧洲市场调研与外贸平台协作' },
      ],
    },
  },
  invisible: {
    tdk: {
      title: '隐形人机场评测与测速：¥24/144GB IEPL 纯专线、高纯净度落地与 AI 工具节点实测',
      description: '隐形人机场全面档案：¥24/月提供 144 GB/月流量，采用 IEPL 纯专线搭配高纯净度落地 IP，直击 ChatGPT/Claude 风控与跨境团队稳定性痛点。附多地区节点延迟与纯净度分析。',
      keywords: '隐形人机场,隐形人测速,IEPL纯专线机场,高纯净度落地机场,ChatGPT专用机场,Claude防风控机场,24元144GB机场',
    },
    nodeCoverage: {
      regions: ['香港（IEPL 纯专线）', '日本（高纯净度 AI 优选）', '新加坡（高纯净度亚太核心）', '台湾（洁净落地节点）', '美国（美西高纯净度落地）', '英国/德国（欧美商务落地）'],
      entryArch: 'IEPL 二层以太网纯专线穿透跨境链路 + 严选低风控高纯净度海外落地 IP 池',
      protocols: '全平台适配 Mihomo / Clash Verge Rev、Surge、Shadowrocket、Sing-box，支持精细分流规则',
      unlockAndAi: '专为 ChatGPT、Claude、Gemini、Cursor、Copilot 及海外专业 SaaS 打造，显著降低人机验证频率',
      multiplierNote: '¥24/144 GB 面向效率优先的专业用户与跨境团队，建议用规则分流保护高价值纯净流量',
    },
    speedMetrics: {
      testNote: '以下指标基于 IEPL 纯专线与高纯净度落地维护定位的综合参考评估；AI 平台风控策略动态更新，建议固定日/新/美节点月付实测。',
      ispSummary: '电信：IEPL 晚高峰低延迟低丢包 ｜ 联通：响应极速稳定 ｜ 移动：全线以太网专线入口顺滑',
      rows: [
        { region: '香港 IEPL', lineType: 'IEPL 纯专线', latencyRef: '30–46 ms', peakStability: '极高', throughputRef: '高带宽秒开、开发拉取极快', scenarioFit: 'GitHub、云控制台、跨国团队办公' },
        { region: '日本 IEPL', lineType: 'IEPL 纯专线 + 洁净落地', latencyRef: '50–70 ms', peakStability: '极高', throughputRef: '流式响应零卡顿、4K 流畅', scenarioFit: 'Claude / ChatGPT / Cursor 主力首选' },
        { region: '新加坡 IEPL', lineType: 'IEPL 纯专线 + 洁净落地', latencyRef: '62–84 ms', peakStability: '极高', throughputRef: '高稳定长连接输出', scenarioFit: 'AI 重度工作流、海外支付与 SaaS' },
        { region: '美国西海岸', lineType: 'IEPL 纯专线 + 洁净落地', latencyRef: '136–166 ms', peakStability: '高稳', throughputRef: '美区服务顺畅低验证', scenarioFit: '美区 AI 专属功能、Stripe/AWS 等平台' },
        { region: '欧洲节点', lineType: 'IEPL 跨境专线', latencyRef: '168–208 ms', peakStability: '高稳', throughputRef: '商务与科研访问平稳', scenarioFit: '欧洲跨境业务与学术机构访问' },
      ],
    },
  },
  flyv: {
    tdk: {
      title: '飞V机场怎么样？¥4.9/100GB 超低价入门套餐、优化线路测速与备用订阅评测',
      description: '飞V机场实测档案：全站超低试错门槛，¥4.9/月即可获 100 GB/月流量与优化线路接入。详解节点覆盖、非高峰与晚高峰速度预期，以及作为高端主力“应急备线”的实用价值。',
      keywords: '飞V机场,飞V测速,4.9元机场,5元100GB机场,超便宜备用机场,新手入门梯子,低价机场推荐',
    },
    nodeCoverage: {
      regions: ['香港（常规优化节点）', '日本（日常浏览与学习）', '新加坡（亚太优化）', '台湾（基础覆盖）', '美国（大流量备用下载）'],
      entryArch: '成本控制导向的优化线路架构，在不足 5 元月费区间内提供稳定可用的基础海外连接',
      protocols: '支持 Clash Verge Rev / Mihomo、Shadowrocket、v2rayN、FlClash 等主流客户端快速导入',
      unlockAndAi: '适合网页检索、社交媒体、非高峰 1080P 视频及主机场维护时的应急顶替',
      multiplierNote: '¥4.9/100 GB 试错成本极低，强烈建议按月续费即可，作为备用订阅常备性价比极高',
    },
    speedMetrics: {
      testNote: '以下指标基于 5 元以内超低价优化线路的客观预期整理：白天与闲时流畅，晚高峰建议配合客户端自动测速择优切换节点。',
      ispSummary: '电信：白天浏览流畅，晚高峰择优切换 ｜ 联通：优化入口整体可用率良好 ｜ 移动：比纯直连更易连通',
      rows: [
        { region: '香港节点', lineType: '优化线路', latencyRef: '45–80 ms', peakStability: '中等（闲时快，高峰波动）', throughputRef: '日常网页与 1080P 顺畅', scenarioFit: '新手入门、日常应急备份、社交浏览' },
        { region: '日本节点', lineType: '优化线路', latencyRef: '68–105 ms', peakStability: '中等偏稳', throughputRef: '常规视频与文档流畅', scenarioFit: '学习查资料、轻度 AI 对话备用' },
        { region: '新加坡节点', lineType: '优化线路', latencyRef: '80–120 ms', peakStability: '中等', throughputRef: '满足基础浏览与下载', scenarioFit: '亚太分流与备用节点' },
        { region: '美国节点', lineType: '优化线路', latencyRef: '165–220 ms', peakStability: '中等', throughputRef: '闲时大文件下载性价比高', scenarioFit: '非高峰大体积安装包/镜像分担下载' },
      ],
    },
  },
  laddercloud: {
    tdk: {
      title: '梯子云 (LadderCloud) 评测：¥25/125GB 优化中转/专线套餐、多设备共享与测速分析',
      description: '梯子云（LadderCloud）深度评测：¥25/月提供 125 GB/月流量，采用优化中转结合专线混合通道，专为多设备日常共享、家庭软路由与大流量下载打造。附各区节点延迟与吞吐参考。',
      keywords: '梯子云,LadderCloud,梯子云机场,梯子云测速,梯子云套餐,多设备共享机场,软路由机场推荐,25元125GB机场',
    },
    nodeCoverage: {
      regions: ['香港（中转+专线双轨）', '日本（高吞吐优化）', '新加坡（多端稳定节点）', '台湾（家庭影音补充）', '美国（大带宽下载与美区）', '欧洲（常规覆盖）'],
      entryArch: '优化中转 + 专线双轨混合架构，中转线负责高带宽下载与多端视频流，专线保障低延迟核心办公',
      protocols: '全平台兼容 Mihomo / Clash Verge Rev、Shadowrocket、Surge 及 OpenWrt 软路由 OpenClash',
      unlockAndAi: '多终端同时在线流媒体观看、软件更新与日常 AI/办公协作表现均衡',
      multiplierNote: '¥25/125 GB 建议部署于家庭多端或软路由并开启 Rule 分流，大文件下载优选 1x 中转节点',
    },
    speedMetrics: {
      testNote: '以下指标基于梯子云混合专线架构在家庭多终端并发与晚高峰（20:00–23:30）的参考评估，下单前请核对同时在线设备规则并先月付实测。',
      ispSummary: '电信：中转+专线双轨吞吐稳 ｜ 联通：多端并发带宽表现优秀 ｜ 移动：优化入口兼容性好',
      rows: [
        { region: '香港节点', lineType: '专线 / 优化中转', latencyRef: '36–56 ms', peakStability: '高稳', throughputRef: '多设备并发下载吞吐充足', scenarioFit: '家庭多端共享、日常办公与高清视频' },
        { region: '日本节点', lineType: '专线 / 优化中转', latencyRef: '58–82 ms', peakStability: '高稳', throughputRef: '4K 视频与资源同步顺畅', scenarioFit: '电视/平板追剧、开发者包拉取' },
        { region: '新加坡节点', lineType: '专线优化', latencyRef: '70–95 ms', peakStability: '稳定', throughputRef: '长连接多端切换平滑', scenarioFit: 'AI 工具、海外协作、跨区浏览' },
        { region: '台湾节点', lineType: '优化中转', latencyRef: '48–72 ms', peakStability: '稳定', throughputRef: '高清流媒体流畅', scenarioFit: '家庭娱乐流媒体补充节点' },
        { region: '美国节点', lineType: '优化中转', latencyRef: '148–188 ms', peakStability: '良好', throughputRef: '大体积文件拉取带宽友好', scenarioFit: '软件镜像、网盘同步与美区站点' },
      ],
    },
  },
  wavenet: {
    tdk: {
      title: '浪网 (WaveNet) 机场评测：¥30/150GB 自研客户端优化线路、高码率 4K 测速与旗舰体验',
      description: '浪网（WaveNet）旗舰档案：品质月付 ¥30 享 150 GB/月流量，主打自研客户端与高带宽深度优化线路一体化体验。详解一键连接生态、4K/HDR 峰值测速参考及适用人群。',
      keywords: '浪网,WaveNet,浪网机场,浪网测速,自研客户端机场,30元旗舰机场,高码率4K机场,高端省心机场推荐',
    },
    nodeCoverage: {
      regions: ['香港（高带宽旗舰节点）', '日本（高码率 4K 优选）', '新加坡（低拥塞核心枢纽）', '台湾（高清影音节点）', '美国（高带宽美西集群）', '欧洲（高品质覆盖）'],
      entryArch: '自研客户端智能调度 + 高带宽深度优化线路，端到端自动优选低负载高速通道',
      protocols: '官方自研全平台客户端开箱一键连接（无需手写分流规则）；第三方订阅兼容性以面板说明为准',
      unlockAndAi: '高码率 4K / HDR 流媒体、大屏电视观影与重度海外办公/AI 工具均提供旗舰级流畅度',
      multiplierNote: '¥30/150 GB 旗舰定位通过较高客单价严格控制并发密度，主打“不折腾 + 高带宽”质感',
    },
    speedMetrics: {
      testNote: '以下指标基于 30 元旗舰档位自研优化线路在千兆宽带及晚高峰（20:00–23:30）的高带宽输出参考评估，建议先月付体验自研客户端。',
      ispSummary: '电信：晚高峰峰值带宽裕量足 ｜ 联通：高码率 4K 拉流极顺滑 ｜ 移动：智能调度自动规避拥堵入口',
      rows: [
        { region: '香港旗舰节点', lineType: '自研优化高带宽', latencyRef: '30–46 ms', peakStability: '极高', throughputRef: '高码率 4K HDR 秒播无卡顿', scenarioFit: '大屏发烧观影、重度冲浪、省心一键连' },
        { region: '日本旗舰节点', lineType: '自研优化高带宽', latencyRef: '50–70 ms', peakStability: '极高', throughputRef: '4K60 帧拖动响应极快', scenarioFit: 'YouTube/Netflix 4K、AI 重度交互' },
        { region: '新加坡旗舰节点', lineType: '自研优化高带宽', latencyRef: '62–85 ms', peakStability: '极高', throughputRef: '高并发大带宽稳定', scenarioFit: '跨国办公、素材库浏览、AI 工具' },
        { region: '台湾旗舰节点', lineType: '自研优化高带宽', latencyRef: '42–60 ms', peakStability: '高稳', throughputRef: '高清剧集高码率流畅', scenarioFit: '繁中流媒体与亚太影音体验' },
        { region: '美国旗舰节点', lineType: '自研优化高带宽', latencyRef: '135–165 ms', peakStability: '高稳', throughputRef: '跨洋高带宽输出稳健', scenarioFit: '美区 4K 流媒体与海外重度网络需求' },
      ],
    },
  },
  lingdong: {
    tdk: {
      title: '灵动云机场评测与测速：¥20/100GB Trojan 优化节点套餐、移动端省电与办公体验',
      description: '灵动云机场专业评测：均衡月付 ¥20 含 100 GB/月流量，主打省心均衡的优化节点与成熟 Trojan 协议支持。查看各地区节点延迟参考、通勤移动端适配与日常办公选购建议。',
      keywords: '灵动云,灵动云机场,灵动云测速,Trojan机场推荐,20元100GB机场,日常办公稳定机场,省心优质机场',
    },
    nodeCoverage: {
      regions: ['香港（Trojan 省心主力）', '日本（办公与 AI 优化）', '新加坡（稳健亚太节点）', '台湾（日常浏览）', '美国（常规海外服务）'],
      entryArch: '优化节点架构 + 成熟 Trojan TLS 加密传输，握手隐蔽自然、长连接稳健且对移动设备省电友好',
      protocols: '原生主打 Trojan 协议，全面兼容 Clash Verge Rev / Mihomo、Shadowrocket、v2rayN、Sing-box',
      unlockAndAi: '日常网页办公、海外邮箱、轻度 1080P 流媒体与 AI 对话工具表现平稳省心',
      multiplierNote: '¥20/100 GB 均衡配额控载得当，配合客户端 Rule 规则分流与订阅自动更新几乎零维护',
    },
    speedMetrics: {
      testNote: '以下指标基于 Trojan 优化节点在日常办公、移动通勤与晚高峰（20:00–23:30）的综合参考表现，建议先月付验证本地宽带体验。',
      ispSummary: '电信：TLS 长连接稳定少断流 ｜ 联通：近岸响应均衡 ｜ 移动：5G/Wi-Fi 切换重连迅速',
      rows: [
        { region: '香港节点', lineType: 'Trojan 优化节点', latencyRef: '38–58 ms', peakStability: '高稳', throughputRef: '网页与办公协作秒响应', scenarioFit: '白天日常办公、移动端通勤常驻' },
        { region: '日本节点', lineType: 'Trojan 优化节点', latencyRef: '60–84 ms', peakStability: '稳定', throughputRef: '1080P/4K 轻度观影顺畅', scenarioFit: 'AI 对话工具、技术文档、日常视频' },
        { region: '新加坡节点', lineType: 'Trojan 优化节点', latencyRef: '72–96 ms', peakStability: '稳定', throughputRef: '长连接在线率高', scenarioFit: '海外邮件、SaaS 工具与 AI 分流' },
        { region: '台湾节点', lineType: 'Trojan 优化节点', latencyRef: '48–72 ms', peakStability: '良好', throughputRef: '常规流媒体流畅', scenarioFit: '亚太资讯与日常备用节点' },
        { region: '美国节点', lineType: 'Trojan 优化节点', latencyRef: '148–185 ms', peakStability: '良好', throughputRef: '办公检索与文本交互稳', scenarioFit: '美区服务访问与备用节点' },
      ],
    },
  },
  globalcloud: {
    tdk: {
      title: '全球云 (GlobalCloud) 机场评测：¥20/120GB 深度中转优化套餐、节点分布与三网测速',
      description: '全球云机场深度档案：经典月付 ¥20 享 120 GB/月均衡流量，采用国内多入口深度中转优化架构。汇总港日新台美节点延迟参考、三网跨运营商兼容性与日常流媒体观看表现。',
      keywords: '全球云,GlobalCloud,全球云机场,全球云测速,20元120GB机场,中转优化机场,三网通用优质机场,日常流媒体机场',
    },
    nodeCoverage: {
      regions: ['香港（深度中转主力）', '日本（东京优化中转）', '新加坡（亚太中转节点）', '台湾（日常流媒体）', '美国（美西多线中转）', '欧洲（常规地区补充）'],
      entryArch: '国内优质多入口深度中转优化 + 国际段路由调优，显著改善电信/联通/移动三网直连丢包问题',
      protocols: '兼容 Clash Verge Rev / Mihomo、Shadowrocket、v2rayN、Sing-box 等全平台通用订阅',
      unlockAndAi: '兼顾日常海外网页、社媒刷图、YouTube 1080P/4K 观看与主流 AI 工具辅助使用',
      multiplierNote: '¥20/120 GB 经典均衡配置，建议开启客户端自动测速优选与本地宽带契合度最高的地区入口',
    },
    speedMetrics: {
      testNote: '以下指标基于深度中转优化架构在三网常规宽带及晚高峰（20:00–23:30）的综合参考评估，因各省运营商到中转入口路由略有差异，建议月付实测。',
      ispSummary: '电信：多入口分流表现平稳 ｜ 联通：中转带宽吞吐顺畅 ｜ 移动：国内入口接管显著降低直连高延迟',
      rows: [
        { region: '香港中转', lineType: '深度中转优化', latencyRef: '40–62 ms', peakStability: '稳定', throughputRef: '网页与高清流媒体顺畅', scenarioFit: '日常网页、社媒图文、常规办公' },
        { region: '日本中转', lineType: '深度中转优化', latencyRef: '62–86 ms', peakStability: '稳定', throughputRef: 'YouTube 1080P/4K 流畅', scenarioFit: '视频观看、AI 工具、海外资讯' },
        { region: '新加坡中转', lineType: '深度中转优化', latencyRef: '74–98 ms', peakStability: '良好', throughputRef: '均衡持续带宽', scenarioFit: 'AI 分流、东南亚与亚太站点' },
        { region: '台湾中转', lineType: '深度中转优化', latencyRef: '50–76 ms', peakStability: '良好', throughputRef: '高清视频加载流畅', scenarioFit: '繁中内容平台与日常分流' },
        { region: '美国西海岸', lineType: '深度中转优化', latencyRef: '150–190 ms', peakStability: '良好', throughputRef: '满足常规浏览与下载', scenarioFit: '美区资讯、AI 备用与日常下载' },
      ],
    },
  },
};
