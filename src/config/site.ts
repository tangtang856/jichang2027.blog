export const SITE = {
  name: '2027机场节点指南',
  enName: 'jichang2027',
  domain: 'jichang2027.blog',
  url: 'https://jichang2027.blog',
  language: 'zh-CN',
  locale: 'zh_CN',
  description:
    '2027机场节点指南（jichang2027.blog）专注于机场选购、品牌档案、套餐对比以及节点与 VPN 基础科普，帮助读者按预算与线路需求筛选合适方案。',
  defaultImage: '/images/bg-starfield-navigator.jpg',
} as const;

export const MAIN_NAV = [
  { label: '首页', href: '/' },
  { label: '专题导航', href: '/topics/' },
  { label: '机场品牌', href: '/brands/' },
  { label: '套餐对比', href: '/compare/' },
  { label: '文章中心', href: '/blog/' },
  { label: '教程中心', href: '/tutorials/' },
  { label: '站内搜索', href: '/search/' },
] as const;

export const TUTORIAL_CATEGORIES = [
  { slug: 'windows', label: 'Windows 客户端教程' },
  { slug: 'macos', label: 'macOS 客户端教程' },
  { slug: 'ios', label: 'iOS / iPadOS 教程' },
  { slug: 'android', label: 'Android 安卓教程' },
  { slug: 'router', label: '路由器与软路由教程' },
  { slug: 'rules', label: '分流规则与配置进阶' },
  { slug: 'protocols', label: '协议原理与客户端调优' },
  { slug: 'troubleshooting', label: '网络排障与测速诊断' },
  { slug: 'scenarios', label: 'AI工具、流媒体与跨境实操' },
  { slug: 'security', label: '安全、隐私与订阅管理' },
] as const;

export interface TopicPageMeta {
  slug: string;
  href: string;
  keyword: string;
  title: string;
  description: string;
  summary: string;
}

export const CORE_TOPICS: TopicPageMeta[] = [
  {
    slug: 'home',
    href: '/',
    keyword: '机场推荐',
    title: '机场推荐：找到适合你的线路 - 2027机场节点指南',
    description: '围绕机场推荐提供综合选购指南、15家品牌档案入口与多周期套餐横向对比。',
    summary: '综合选购、品牌入口和套餐对比',
  },
  {
    slug: 'nodes',
    href: '/nodes/',
    keyword: '节点推荐',
    title: '节点推荐：按地区、用途与时段筛选稳定节点 - 2027机场节点指南',
    description: '根据香港、日本、新加坡、美国等地区特征与晚高峰表现，整理节点推荐实用策略。',
    summary: '按地区、用途和时段选择节点',
  },
  {
    slug: 'proxy',
    href: '/proxy/',
    keyword: '梯子推荐',
    title: '梯子推荐：代理订阅、VPN 应用与自建方案对比 - 2027机场节点指南',
    description: '客观比较机场代理订阅、商业 VPN 应用与自行管理 VPS 三种方案的成本与维护门槛。',
    summary: '比较代理订阅、VPN 应用与自行管理方案',
  },
  {
    slug: 'vpn',
    href: '/vpn/',
    keyword: 'VPN',
    title: 'VPN 基础科普：加密隧道、系统路由与隐私边界 - 2027机场节点指南',
    description: '深入浅出解释 VPN 隧道加密原理、分流路由机制以及机场代理与传统 VPN 的边界。',
    summary: '解释隧道、路由和隐私边界',
  },
  {
    slug: 'airport-nodes',
    href: '/airport-nodes/',
    keyword: '机场节点',
    title: '机场节点解析：入口、出口、中转与专线标签说明 - 2027机场节点指南',
    description: '系统拆解机场节点的国内入口、跨境中转、落地出口及 IEPL/IPLC/BGP 标签含义。',
    summary: '解释入口、出口、中转和线路标签',
  },
  {
    slug: 'premium',
    href: '/premium/',
    keyword: '优质机场',
    title: '优质机场评估标准：稳定性、工单售后与条款透明度 - 2027机场节点指南',
    description: '从晚高峰可用率、客服响应效率与服务条款透明度，归纳优质机场的核心筛选标准。',
    summary: '稳定性、客服与条款透明度',
  },
  {
    slug: 'high-end',
    href: '/high-end/',
    keyword: '高端机场',
    title: '高端机场指南：纯专线覆盖、峰值容量与多线冗余 - 2027机场节点指南',
    description: '面向跨境团队与高频办公用户，解析高端机场在 IEPL/IPLC 覆盖、容量与冗余上的优势。',
    summary: '专线覆盖、峰值容量及冗余',
  },
  {
    slug: 'budget',
    href: '/budget/',
    keyword: '性价比机场',
    title: '性价比机场指南：流量倍率、套餐有效期与实际支出核算 - 2027机场节点指南',
    description: '学会看懂流量倍率、有效期与单 GB 成本，挑选真正划算的性价比机场方案。',
    summary: '流量倍率、套餐有效期与实际支出',
  },
  {
    slug: 'vpn-recommendation',
    href: '/vpn-recommendation/',
    keyword: 'VPN推荐',
    title: 'VPN推荐：按多端设备、隐私条款与预算挑选工具 - 2027机场节点指南',
    description: '针对不同操作系统设备、隐私合规需求与预算区间整理的 VPN推荐 实用框架。',
    summary: '按设备、隐私条款和预算选购 VPN',
  },
];
