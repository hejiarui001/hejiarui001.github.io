# Wuliaole Personal Website (Astro 5)

三合一融合工程个人网站：**个人主页 (`/`) + 技术博客 (`/blog`) + VitePress 风格知识库 (`/docs`) + Pagefind 离线全文搜索 (`/search`)**。

## 目录结构

```text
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
├── pages/                # 静态路由页面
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

## 部署至 Cloudflare Pages

1. 将本目录推送到独立的公开 GitHub 仓库（确认不含任何私人内网 IP、密码或代理信息）。
2. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择该仓库。
3. 构建配置：
   - **Framework preset**：`Astro`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Node version**（如需要）：环境变量 `NODE_VERSION = 22`
4. 部署完成后，在 **Custom domains** 绑定 **`www.wuliaole.dpdns.org`**（避免动到根域 `wuliaole.dpdns.org`）。

## 自定义提示

- 修改昵称、标语、GitHub 与 Email 链接：只需编辑 `src/site.config.ts`。
- 新增项目/博客/手册：直接在 `src/content/` 对应目录下添加 `.md` 文件即可自动出现在列表与全文搜索中。
