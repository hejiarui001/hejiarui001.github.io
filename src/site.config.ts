export interface SkillGroup {
  title: string;
  accent: 'blue' | 'green' | 'amber' | 'violet';
  items: string[];
}

export const SITE = {
  brand: 'Wuliaole',
  title: 'Wuliaole · Embedded & Network Lab',
  description: '个人工程主页、技术博客与结构化知识库 —— 聚焦嵌入式系统、硬件 PCB、网络架构与自动化工具。',
  url: 'https://www.wuliaole.dpdns.org',
  author: 'Wuliaole',
  tagline: '面向可靠性与第一性原理的软硬件工程实践',
  bio: '专注于 STM32 / Cortex-M 嵌入式固件、多层硬件 PCB 设计、Homelab 网络架构与 Python 自动化工具开发。在这里沉淀经过实测验证的设计规范、踩坑记录与开源项目。',
  statusText: 'Available for Engineering Collaboration',
  location: 'China',
  domains: ['嵌入式系统', '硬件 PCB', '网络架构', '自动化工具'],
  social: {
    github: 'https://github.com/your-username',
    email: 'mailto:hello@example.com',
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects/' },
    { label: '博客', href: '/blog/' },
    { label: '知识库', href: '/docs/' },
    { label: '搜索', href: '/search/' },
  ],
  docSections: ['嵌入式开发', '网络架构'],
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
} as const;
