---
title: "从零开始：用 Astro 5 + Pagefind + GitHub Pages 免费搭建个人网站"
description: "零服务器成本复刻本站：从安装 Node.js、初始化 Astro 5、写 Markdown 自动生成网页、接入 Pagefind 离线搜索与 Giscus 评论，到 GitHub Actions 自动上线。"
section: "从零实战教程"
order: 3
---

不用买服务器、不用备案、不用懂复杂后端——只要有一个 GitHub 账号，照着这 5 步就能免费搭出和我现在一模一样的 **「个人主页 + 博客 + 知识库 + 离线全文搜索 + 评论区」** 网站。

```mermaid
flowchart LR
  S0["Step 0: 装 Node 20 + Git"] --> S1["Step 1: 创建 Astro 5 项目"]
  S1 --> S2["Step 2: 配置 Markdown 集合"]
  S2 --> S3["Step 3: 接入 Pagefind 离线搜索"]
  S3 --> S4["Step 4: 接入免费 Giscus 评论"]
  S4 --> S5["Step 5: 推送 GitHub 自动上线"]
```

---

## Step 0：准备环境

1. 安装 **Node.js 20 LTS**（安装后在终端运行 `node -v` 确认版本 `>= 20`）。
2. 安装 **Git** 并登录你的 **GitHub 账号**。
3. **Windows 小贴士**：如果 PowerShell 报错 `无法加载文件 npm.ps1`，不要折腾执行策略，直接把教程里的 `npm` / `npx` 换成 **`npm.cmd` / `npx.cmd`** 即可。

---

## Step 1：初始化 Astro 5 项目并开启公式/代码高亮

打开终端，依次执行：

```bash
# 1. 创建新项目（交互选择 Empty 空模板 + TypeScript）
npm create astro@latest my-site
cd my-site

# 2. 安装数学公式 (KaTeX) 与离线搜索 (Pagefind) 依赖
npm install katex remark-math rehype-katex pagefind
```

编辑根目录的 `astro.config.mjs`，替换为以下配置（把 `site` 换成你自己的 GitHub 用户名）：

```js
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://你的用户名.github.io',
  output: 'static',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
```

---

## Step 2：用 Markdown 管理博客（Content Collections）

新建 `src/content.config.ts`，告诉 Astro 去哪里扫描 Markdown 文章并校验头部字段：

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
```

新建第一篇文章 `src/content/blog/hello-world.md`：

```markdown
---
title: "我的第一篇博客"
description: "用 Astro 5 搭建个人网站的记录。"
pubDate: 2026-12-29
tags: ["Astro", "建站"]
draft: false
---

你好，世界！行内公式测试：$E = mc^2$。
```

再新建文章详情路由 `src/pages/blog/[...slug].astro`，保存后每次在 `src/content/blog/` 新增 `.md` 文件就会自动生成对应网页：

```astro
---
import { getCollection, render } from 'astro:content';

export async function getStaticPaths() {
  const posts = (await getCollection('blog')).filter((p) => !p.data.draft);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

const { post } = Astro.props;
const { Content } = await render(post);
---
<article>
  <h1>{post.data.title}</h1>
  <Content />
</article>
```

---

## Step 3：接入 Pagefind 零后端离线搜索

修改 `package.json` 中的 `build` 脚本，让每次构建完 HTML 自动生成本地检索索引：

```json
"scripts": {
  "dev": "astro dev --host 127.0.0.1 --port 4321",
  "build": "astro build && npx pagefind --site dist",
  "preview": "astro preview"
}
```

- 给需要参与搜索的正文区域加上 `data-pagefind-body`（例如 `<main data-pagefind-body>`）；
- 给 404 页面、评论区或按钮等不想被搜到的区域加上 `data-pagefind-ignore`。

> [!NOTE]
> 本地跑 `npm run dev` 时不会生成 `dist/pagefind/` 目录，所以想在本地测试搜索效果，要改用 **`npm run build && npm run preview`** 打开预览地址。

---

## Step 4：免费接入 Giscus 评论区

1. 在 GitHub 仓库页面打开 **Settings → General → Features**，勾选 **`Discussions`**。
2. 访问 [github.com/apps/giscus](https://github.com/apps/giscus)，点击 **Install**，仅勾选授权给你的网站仓库。
3. 打开 [giscus.app/zh-CN](https://giscus.app/zh-CN)，填入 `你的用户名/你的用户名.github.io`，选择映射方式 `pathname` 和一个分类（如 `Announcements`），把生成的 `<script src="https://giscus.app/client.js" ...>` 复制到文章详情页底部即可。

---

## Step 5：推送到 GitHub Pages 自动部署上线

1. 在 GitHub 新建一个**公开（Public）**仓库，名字**必须**严格叫 **`你的用户名.github.io`**。
2. 在项目里新建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: "npm"
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

3. 回到 GitHub 仓库：**Settings → Pages → Build and deployment → Source**，选择 **`GitHub Actions`**。
4. 本地推送代码：

```bash
git init -b main
git add -A
git commit -m "feat: initial Astro 5 personal site"
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
git push -u origin main
```

等待仓库 **Actions** 页面变成绿色对勾（通常 1 分钟内），打开 `https://你的用户名.github.io` 就能看到你的个人网站了！之后每次写完新的 Markdown 文章直接 `git push`，网站和全文搜索都会自动更新。
