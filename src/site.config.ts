import momentsData from './data/moments.json';

export interface SkillGroup {
  title: string;
  accent: 'blue' | 'green' | 'amber' | 'violet';
  items: string[];
}

export interface AboutPrinciple {
  title: string;
  badge: string;
  accent: 'blue' | 'green' | 'amber' | 'violet';
  detail: string;
}

export interface AboutGearGroup {
  title: string;
  accent: 'blue' | 'green' | 'amber' | 'violet';
  items: string[];
}

export interface AboutTimelineItem {
  period: string;
  title: string;
  summary: string;
}

export interface MomentItem {
  date: string;
  tag: string;
  accent: 'blue' | 'green' | 'amber' | 'violet';
  content: string;
  image?: string;
}

export const SITE = {
  brand: 'Wuliaole',
  title: 'Wuliaole · Embedded & Network Lab',
  description: '个人工程主页、技术博客与结构化知识库 —— 聚焦嵌入式系统、硬件 PCB、网络架构与自动化工具。',
  url: 'https://hejiarui001.github.io',
  author: 'Wuliaole',
  tagline: '面向可靠性与第一性原理的软硬件工程实践',
  bio: '专注于 STM32 / Cortex-M 嵌入式固件、多层硬件 PCB 设计、Homelab 网络架构与 Python 自动化工具开发。在这里沉淀经过实测验证的设计规范、踩坑记录与开源项目。',
  statusText: 'Available for Engineering Collaboration',
  location: 'China',
  launchDate: '2026-10-01',
  heroPhrases: [
    '面向可靠性与第一性原理的软硬件工程实践',
    'STM32 / Cortex-M 固件 · 四层硬件 PCB 设计',
    '开源硬件 · RouterOS 网络架构 · 自动化工具',
    '从原理图与寄存器出发，把踩坑沉淀成手册',
  ],
  domains: ['嵌入式系统', '硬件 PCB', '网络架构', '自动化工具'],
  social: {
    github: 'https://github.com/hejiarui001',
    email: 'mailto:he.jiarui060210@gmail.com',
  },
  giscus: {
    repo: 'hejiarui001/hejiarui001.github.io',
    repoId: 'R_kgDOWbBmdQ',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWbBmdc4DOsUk',
    mapping: 'pathname',
    lang: 'zh-CN',
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects/' },
    { label: '博客', href: '/blog/' },
    { label: '动态', href: '/moments/' },
    { label: '知识库', href: '/docs/' },
    { label: '速查', href: '/cheatsheet/' },
    { label: '休闲区', href: '/arcade/' },
    { label: '关于', href: '/about/' },
    { label: '搜索', href: '/search/' },
  ],
  docSections: ['从零实战教程', '嵌入式开发', '网络架构', '工具链与自动化'],
  skills: [
    {
      title: '嵌入式与固件',
      accent: 'blue',
      items: ['STM32 / HAL / LL', 'C / C++', 'DMA / PWM / UART / SPI', 'RTOS / 状态机调度', 'pyOCD / SWD 调试', 'VOFA+ 遥测'],
    },
    {
      title: '硬件与 PCB',
      accent: 'amber',
      items: ['EasyEDA Pro', '同步 Buck 电源', 'CAN / RS485 总线', 'EMC / 回流地规划', 'BOM 选型与 DRC 门禁', '示波器与逻辑分析'],
    },
    {
      title: '网络与基础设施',
      accent: 'green',
      items: ['Linux / Docker', 'RouterOS v7', 'TCP/IP 与 BBR 调优', 'DNS / TLS 架构', 'Suricata IDS', 'WireGuard / Mesh'],
    },
    {
      title: '工具链与自动化',
      accent: 'violet',
      items: ['Python / CLI / GUI', 'Git / CI-CD', 'Astro / TypeScript', 'SQLite', '串口协议解析', '自动化测试脚本'],
    },
  ] satisfies SkillGroup[],
  about: {
    emailAddress: 'he.jiarui060210@gmail.com',
    principles: [
      {
        title: '物理第一性原理',
        badge: 'Principle 01',
        accent: 'blue',
        detail: '从寄存器手册、电气时序与真实抓包出发定位问题，而非凭经验盲调或以“看起来没报错”替代实证。',
      },
      {
        title: '确定性与可复现',
        badge: 'Principle 02',
        accent: 'green',
        detail: '嵌入式侧坚持零动态分配与固定周期调度，网络侧优先硬件级二层隔离，高频流程全部收敛为可复现脚本。',
      },
      {
        title: '沉淀与开源闭环',
        badge: 'Principle 03',
        accent: 'amber',
        detail: '把每次踩坑复盘、投板清单与架构取舍统一归档到知识库，形成可检索、可迭代的个人工程资产。',
      },
    ] satisfies AboutPrinciple[],
    gear: [
      {
        title: '嵌入式与调试',
        accent: 'blue',
        items: ['STM32 Cortex-M 系列开发板', 'CMSIS-DAP / ST-Link 探针', 'pyOCD 命令行烧录与调试', 'VOFA+ 实时波形遥测', 'EasyEDA Pro 原理图 / PCB', '逻辑分析仪与示波器'],
      },
      {
        title: '网络与 Homelab',
        accent: 'green',
        items: ['RouterOS v7 主路由', 'x86 轻量边缘节点', 'Docker Compose 服务编排', 'DNS 分流与广告过滤', 'Suricata IDS 入侵检测', 'WireGuard / Mesh 互联'],
      },
      {
        title: '开发与自动化',
        accent: 'violet',
        items: ['Windows / Linux 双系统', 'Python CLI 与桌面工具', 'Astro 5 / TypeScript', 'GitHub Actions CI/CD', 'Pagefind 离线全文索引', 'SQLite 本地数据存储'],
      },
    ] satisfies AboutGearGroup[],
    timeline: [
      {
        period: '2026 Q4',
        title: '构建个人工程网站与极客休闲区',
        summary: '基于 Astro 5 + GitHub Pages 搭建融合个人主页、博客、知识库与离线搜索的静态站点，并新增 4 款零依赖原生小游戏。',
      },
      {
        period: '2026 Q4',
        title: '沉淀 ChainProxy Studio 与网络调优笔记',
        summary: '完成跨平台网络诊断桌面工具架构整理，记录 TCP 延迟与协议栈调优实测笔记。',
      },
      {
        period: '2026 Q4',
        title: '收敛 STM32 PIA 分层固件与 Homelab 架构',
        summary: '确立四层可移植 Cortex-M 固件骨架（DMA 环形缓冲 + 零动态分配）与硬件二层隔离的实验室边缘网络架构。',
      },
    ] satisfies AboutTimelineItem[],
  },
  moments: momentsData as MomentItem[],
} as const;
