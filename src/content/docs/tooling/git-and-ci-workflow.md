---
title: "Git 规范与静态站点 CI/CD 流水线"
description: "详述 GitHub Actions OIDC 部署配置、Astro + Pagefind 构建顺序、Windows 常见环境坑点、搜索索引边界控制与语义化版本打标流程。"
section: "工具链与自动化"
order: 1
---

本手册记录本静态工程站点与日常开源仓库的协作、自动化构建与发布规范，目标是让每次推送都做到 **可复现、可回滚、零脏产物**。

## 1. 静态站点自动化部署拓扑

```mermaid
flowchart LR
  PUSH["推送至 main 分支"] --> CI["GitHub Actions (ubuntu-latest / Node 20)"]
  CI --> INSTALL["npm ci 还原锁定依赖"]
  INSTALL --> BUILD["astro build 生成 HTML / RSS / Sitemap"]
  BUILD --> INDEX["pagefind --site dist 构建离线检索索引"]
  INDEX --> UPLOAD["upload-pages-artifact 上传 ./dist"]
  UPLOAD --> DEPLOY["deploy-pages 发布至 GitHub Pages"]
```

## 2. `deploy.yml` 关键配置解析

```yaml
permissions:
  contents: read     # 最小权限：仅读仓库代码
  pages: write       # 允许写入 GitHub Pages
  id-token: write    # OIDC 令牌认证，无需手填长期 Secret

concurrency:
  group: "pages"
  cancel-in-progress: false  # 防止连续推送中途取消正在执行的发布步骤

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
      - run: npm run build   # 内部串行: astro build && npx pagefind --site dist
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
```

**关键顺序约束**：`pagefind --site dist` 必须在 `astro build` 生成完整 HTML 后再运行；若页面需要排除出全文搜索（如 `404.astro`、评论区 `GiscusComments.astro`、休闲区游戏操作面板），统一在容器上加 `data-pagefind-ignore`。

## 3. 约定式提交前缀（Conventional Commits）

| 前缀 | 适用场景 | 示例 |
| :--- | :--- | :--- |
| `feat:` | 新增页面、功能模块或新工具能力 | `feat: add arcade, about and giscus` |
| `fix:` | 修复渲染异常、死链或逻辑 Bug | `fix: bind dev server to IPv4 loopback` |
| `docs:` | 补充或修订博客、知识库与 README | `docs: expand pyOCD and Buck details` |
| `chore:` | 依赖更新、构建配置与仓库维护 | `chore: migrate deploy to GitHub Pages` |

## 4. 本地开发与 Windows 实战踩坑清单

| 现象 | 根因 | 解法 |
| :--- | :--- | :--- |
| PowerShell 报 `无法加载文件 npm.ps1` | 系统执行策略禁用了 `.ps1` 包装脚本 | 统一改用 `npm.cmd` 与 `npx.cmd` |
| Chrome 访问 `localhost:4321` 拒绝连接 | `astro dev` 默认仅监听 IPv6 `::1:4321` | 启动时显式指定 `--host 127.0.0.1 --port 4321` |
| `dev` 模式下 `Ctrl+K` 搜索提示未加载索引 | Pagefind 索引仅在构建期写入 `dist/pagefind/` | 搜索验证须执行 `npm.cmd run build && npm.cmd run preview` |
| 推送后 GitHub 多出一个失败的第三方检查 | 仓库迁移前遗留了 Cloudflare Workers Git 绑定 | 在 Cloudflare Dashboard 断开旧项目的 Git 连接 |
| `astro dev` 与 `astro build` 并发报 `Duplicate id` | 两个进程同时刷新 `.astro/` 内容存储缓存 | 正常不影响最终 `dist/` 产物；严谨发版可先停 `dev` 再构建 |

## 5. 发布门禁与语义化打标流程

发布较大版本里程碑时，执行以下命令完成构建验收与附注标签推送：

```bash
# 1. 本地全量构建与索引核验
npm.cmd run build

# 2. 检查工作区与脱敏（确保无 .log / .tmp / 私钥 / 真实凭据）
git status -sb

# 3. 提交、打标并推送
git add -A
git commit -m "docs: enrich engineering guides with formulas and code"
git tag -a v1.1.0 -m "Release v1.1.0: detailed hardware, PID, RouterOS and debug guides"
git push origin main --follow-tags
```

> [!TIP]
> 在 GitHub Pages 部署变绿后，建议按 `Ctrl+F5` 强制刷新线上页面，并抽检 `/sitemap.xml` 与 `/rss.xml` 确认新增 URL 已正确收录。
