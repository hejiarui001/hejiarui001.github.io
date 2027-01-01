# DESIGN.md — Precision Instrument Lab

> 设计系统规范（Single Source of Truth）· 适用于 `Wuliaole · Embedded & Network Lab`（Astro 5 静态工程站）

---

## 1. 视觉定位与核心原则

**方向：精密仪器实验室（Precision Instrument Lab）**

灵感源自示波器界面、半导体 Datasheet 与现代硬件实验室检视台。面向嵌入式固件工程师、硬件爱好者与技术读者，追求**高信噪比、克制的工业质感与可复现的信息层级**。

### 核心准则
1. **单层边界优先**：以 `1px` 细线（Hairline Border）界定层级，禁止在 `1px` 边框卡片上叠加宽泛彩色光晕或大面积霓虹雾效。
2. **数据与正文分层**：无衬线字体（`--font-sans`）负责可读标题与正文，等宽字体（`--font-mono`）仅用于代码、测量数据、芯片型号、时间与状态指标，并统一启用 `font-variant-numeric: tabular-nums`。
3. **无渐变大标题与单侧装饰条**：主标题通过字重、字号与留白建立张力，不使用渐变填充文字；`h2` 与圆角卡片不使用单侧亮色竖条装饰。
4. **阅读宽度与节奏**：长文正文约束在 `max-width: 72ch`，段落行高 `1.75`；标题上方间距始终大于下方间距。
5. **硬件检视台一致性**：所有 PCB / 硬件渲染图统一置于**深色精密检视台画框**（`.pcb-stage`）内——即使在亮色纸感主题下仍保持深炭黑底色与完整 `object-fit: contain` 呈现，避免深色 EDA 截图在白卡中产生撕裂感或被裁切。

---

## 2. 色彩与设计令牌（Design Tokens）

默认主题为深色石墨实验室（`data-theme="dark"`），同时支持工程白纸亮色主题（`data-theme="light"`），完整兼容访客 DIY 强调色（`blue` / `green` / `amber` / `violet`）。

| 令牌 | 暗色（默认） | 亮色（`[data-theme="light"]`） | 用途 |
| :--- | :--- | :--- | :--- |
| `--bg` | `#0b0d11` | `#f5f6f8` | 页面底色 |
| `--bg-elev` | `#11141b` | `#ffffff` | 抬升面板 / 控制台 / 输入框 |
| `--card` | `#131720` | `#ffffff` | 卡片底色 |
| `--card-hover` | `#181d28` | `#f0f3f7` | 卡片悬停底色 |
| `--stage-bg` | `#090b0f` | `#0b0e14` | **PCB 精密检视台**（双主题恒暗） |
| `--border` | `rgba(148, 163, 184, 0.14)` | `rgba(15, 23, 42, 0.10)` | 默认 1px 细线边框 |
| `--border-strong` | `rgba(148, 163, 184, 0.28)` | `rgba(15, 23, 42, 0.22)` | 强调边框 / 悬停边框 |
| `--text` | `#edf2f7` | `#111827` | 主文本（对比度 ≥ 12:1） |
| `--text-muted` | `#9aa7b8` | `#4b5563` | 次要正文 / 摘要（对比度 ≥ 4.5:1） |
| `--text-subtle` | `#6e7d91` | `#6b7280` | 元数据 / 辅助说明 |
| `--accent` | `#38bdf8` | `#0284c7` | 默认主强调色（信号青） |
| `--accent-soft` | `rgba(56, 189, 248, 0.12)` | `rgba(2, 132, 199, 0.10)` | 主强调色浅底 |
| `--green` | `#10b981` | `#059669` | 在线 / 活跃 / 实测指标 |
| `--amber` | `#f59e0b` | `#d97706` | 维护中 / 警示 / 硬件标注 |
| `--violet` | `#a78bfa` | `#7c3aed` | 开源协议 / 特殊分类 |
| `--nav-bg` | `rgba(11, 13, 17, 0.86)` | `rgba(245, 246, 248, 0.88)` | 吸顶导航栏背景 |
| `--code-bg` | `#0d1016` | `#f6f8fa` | 代码块与公式底色 |

### 访客 DIY 强调色覆写（`html[data-accent]`）
- `blue`（默认）：`#38bdf8` / `#0284c7`
- `green`：`#10b981` / `#059669`
- `amber`：`#f59e0b` / `#d97706`
- `violet`：`#a78bfa` / `#7c3aed`

### 原生浏览器表面适配
- `<meta name="color-scheme" content="dark light">` 与 `:root { color-scheme: dark; }` / `[data-theme="light"] { color-scheme: light; }`
- `accent-color: var(--accent)`、`scrollbar-color`、`::selection` 统一走令牌色
- 键盘焦点环统一：`:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`

---

## 3. 字体排版体系

- `--font-sans`: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`
- `--font-mono`: `'JetBrains Mono', 'Cascadia Code', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
- 长文切换：`html[data-font="serif"]` 切换为衬线正文字体。

| 层级 | 字号 | 行高 | 字重 / 字距 |
| :--- | :--- | :--- | :--- |
| Hero `h1` | `clamp(1.85rem, 1.3rem + 2.2vw, 2.75rem)` | `1.16` | `750` / `-0.03em` |
| 页面 `h1` | `clamp(1.65rem, 1.25rem + 1.5vw, 2.25rem)` | `1.2` | `700` / `-0.025em` |
| 区块 `h2` | `1.38rem` | `1.3` | `700` / `-0.02em` |
| 卡片 `h3` | `1.08rem` | `1.35` | `650` / `-0.015em` |
| 正文 `.prose` | `0.98rem` | `1.75` | `400` / `max-width: 72ch` |
| 指标 / 元数据 | `0.78rem`–`0.84rem` | `1.45` | `500` / `tabular-nums` |

---

## 4. 间距、容器与响应式断点

- 常规容器 `--container: 1280px`；宽幅容器 `--wide-container: 1440px`；文档阅读容器 `--docs-container: 1320px`。
- 圆角令牌 `--radius: 12px`（访客可在 `6px–18px` 调节），`--radius-sm: 8px`。
- **核心断点**：
  - `<= 1080px`：文档页隐藏右侧 TOC；博客三栏切换为单栏，且排序为**正文优先 → 工程工具 → 站长侧栏**。
  - `<= 960px`：首页双栏主区切换为单栏；精选硬件展厅与项目网格降为 2 列。
  - `<= 768px`：导航栏折叠为汉堡抽屉（`#mobile-nav-drawer`）；项目与卡片网格降为 1 列；页脚预留底部空间避免悬浮按钮遮挡。
  - `<= 600px`：Hero 操作按钮与命令面板操作自适应 2 列/堆叠。
- **容器查询（`@container`）**：项目卡 `.project-card` 启用 `container-type: inline-size`，在窄容器下自动收紧内边距并精简辅助徽标排布。

---

## 5. 核心组件规范

### 5.1 吸顶导航与移动端抽屉
- 桌面端：左侧品牌标 + 单行主导航 + 右侧发布/搜索（`Ctrl K`）/外观/主题开关。
- 移动端（`<= 768px`）：隐藏横向滚动 `.nav-links`，提供显式汉堡按钮 `#nav-menu-toggle`（`>= 36×36px`）展开 `#mobile-nav-drawer`，支持 `Escape`、点击外部与路由跳转自动关闭。

### 5.2 首页精密布局
1. **Hero 区域（Full-width 2-Column）**：左侧身份标识、动态打字标语、简介、CTA 与领域标签；右侧 **Lab Telemetry Console** 实时时钟（`Asia/Shanghai` + `tabular-nums`）、年度进度、站点统计、快捷搜索/RSS 与最新动态条。
2. **精选硬件展厅（Full-width Showcase）**：脱离侧栏挤压，全宽展示精选硬件项目（`.pcb-stage` 精密检视台 + 协议 + 中文状态 + 关键指标条）。
3. **双栏主区（`minmax(0, 1fr) 310px`）**：左侧为最新博客、知识库入口、可折叠 **工程工作台**（收纳高频公式、三合一速算器、番茄钟与学习资料）与技能矩阵；右侧为精简 `BlogSidebar`。

### 5.3 PCB 精密检视台（`.pcb-stage`）
- 恒暗背景 `var(--stage-bg)`，细微角落准星线，顶部/底部 `1px` 分隔与微元数据条（分类 / 层数或开源协议）。
- 内部图片 `object-fit: contain; padding: 10px;` 保留完整板框，悬停时微缩放（`scale(1.03)`）。
- 详情页仅在顶部 Datasheet 区渲染**一次**主 PCB 检视台大图（点击可进入 `#image-lightbox` 放大），正文中与 `cover` 重复的预览图自动去重。

### 5.4 项目状态统一映射（`src/utils/projectStatus.ts`）
- `Active` → `活跃`（`badge-green`）
- `Maintained` → `维护中`（`badge-amber`）
- `Archived` → `已归档`（`badge-muted`）

### 5.5 离线搜索（Pagefind UI）
- 全量覆写 `--pagefind-ui-*` 与 `.pagefind-ui__search-input` / `__result` / `__result-link` / `__result-excerpt` / `mark` 样式，确保暗亮双主题下输入框、分割线、摘要文字与高亮关键词对比度均 ≥ `4.5:1`。
- 文章页编辑/删除等仅站长可见控件统一标记 `data-pagefind-ignore`，防止污染搜索摘要。

### 5.6 Mermaid、KaTeX 与共享 Canvas 小游戏
- `.mermaid-diagram` 在移动端支持水平滚动且不溢出外层容器。
- 文章/文档右侧 TOC 提取前剔除 KaTeX 重复生成的 MathML / LaTeX 源码文本。
- Canvas 小游戏（`/arcade/` 与 `404.astro`）保持 DPR 上限 `2`、读取 CSS 主题变量自适应暗亮主题。

---

## 6. 动效与视图过渡契约

- 所有脚本监听 `astro:page-load` 完成初始化，监听 `astro:before-swap` 清理计时器、事件监听、观察器与 `rAF`。
- 尊重 `@media (prefers-reduced-motion: reduce)`，关闭非必要过渡与打字机动画。
- 仅对 `transform` 与 `opacity` 等合成层属性执行动效，阅读进度条仅在 `main .prose` 存在的文章/文档页激活，避免非文章页误显示 `100%`。
- 兼容 `.pages.yml`（Pages CMS）、`src/site.config.ts` 与 `src/data/{site-diy,resources,moments}.json` 零破坏映射。
