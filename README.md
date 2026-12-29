# Wuliaole Personal Website (Astro 5)

三合一融合工程个人网站：**个人主页 (`/`) + 技术博客 (`/blog`) + VitePress 风格知识库 (`/docs`) + Pagefind 离线全文搜索 (`/search`)**。

## 目录结构

```text
public/
├── favicon.svg           # 站点图标（与导航栏 Brand Mark 一致）
└── robots.txt            # 搜索引擎抓取规则与 Sitemap 声明
src/
├── site.config.ts        # 站点名称、简介、社交链接、技能矩阵（单文件修改）
├── content.config.ts     # Astro 5 Content Collections 定义
├── content/
│   ├── projects/         # 项目卡片与详情 (Markdown)
│   ├── blog/             # 技术博客文章 (Markdown + KaTeX + Shiki)
│   └── docs/             # 结构化知识库手册 (Markdown)
├── layouts/
│   ├── BaseLayout.astro  # 全局导航、无闪烁明暗主题、页脚
│   └── DocsLayout.astro  # 三栏文档布局 + 左侧目录树 + 右侧大纲 + 上下篇
├── pages/                # 静态路由页面（含 rss.xml.ts 与 sitemap.xml.ts）
└── styles/global.css     # 深色极客工程风 + 亮色主题设计系统
```

## 本地命令

> Windows PowerShell 若禁用 `npm.ps1`，请改用 `npm.cmd` / `npx.cmd`。

```bash
npm install      # 安装依赖
npm run dev      # 本地开发预览
npm run build    # 构建静态产物至 dist/ 并生成 Pagefind 全文索引
npm run preview  # 本地预览生产构建
```

## 部署至 GitHub Pages

本项目已通过 `.github/workflows/deploy.yml` 配置 GitHub Actions 自动构建与发布：

1. 将本目录推送到独立的公开 GitHub 仓库（推送前确认不含任何私人内网 IP、密码或敏感配置）。
2. 在 GitHub 仓库中打开 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
3. 推送至 `main` 分支（或在 Actions 页面手动触发 `workflow_dispatch`）后，流水线会自动使用 **Node 20** 执行 `npm ci && npm run build`（含 Pagefind 全文索引生成），并将 `./dist` 部署至 `https://hejiarui001.github.io`。

## 自定义提示

- 修改昵称、标语、GitHub 与 Email 链接：只需编辑 `src/site.config.ts`。
- 新增项目/博客/手册：直接在 `src/content/` 对应目录下添加 `.md` 文件即可自动出现在列表与全文搜索中。
