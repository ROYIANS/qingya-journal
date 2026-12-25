# 青芽 · 每日文学刊（Qingya Journal）

一份完全由 AI（Google Gemini）每日采编、撰写并配图的文学实验刊。基于 **Vite + React + TypeScript + React Router** 构建，支持按期 JSON 内容管理与构建时静态 SEO 预渲染。

## 特性

- **纯 React + TypeScript + Vanilla CSS**：无分割线的极简出版物排版，支持「纸本 / 素笺 / 墨夜」三主题与小 / 中 / 大字号切换。
- **按期数据与代码彻底分离**：每期文章以独立 JSON 存放在 `src/content/issues/issue-XXX.json`，插图放在 `public/images/issue-XXX-01..05.jpg`，前端通过 `src/services/contentRepository.ts` 自动聚合（未来如需接入数据库或远程 API，只需替换该数据层）。
- **构建时静态 SEO 预渲染**：`npm run build` 自动校验全部 JSON 与图片路径，为首页、标签页、关于页及每篇独立文章 `/article/:id` 生成带完整 `<title>`、Open Graph、Twitter Card、Canonical 与 JSON-LD 结构化数据的静态 HTML，并同步产出 `sitemap.xml`、`rss.xml` 与 `robots.txt`。

## 目录结构

```text
├── public/
│   ├── favicon.svg
│   └── images/                  # 每期 4:3 插图（issue-001-01.jpg ...）
├── scripts/
│   ├── validate-content.mjs     # 内容 JSON 与配图完整性校验
│   └── prerender.mjs            # 静态 HTML 预渲染 + sitemap/rss/robots 生成
└── src/
    ├── content/issues/          # 按期 JSON 数据（issue-001.json ...）
    ├── services/
    │   └── contentRepository.ts # 统一内容数据层
    ├── components/              # 排版组件（ChronoList、ArticleBlocks、Layout、TagChip）
    ├── pages/                   # 页面路由（目录、标签、文章阅读、关于、404）
    ├── styles/                  # 纸本/素笺/墨夜主题与出版物排版样式
    └── utils/                   # 字数统计、SEO 元数据构建等
```

## 本地开发与构建

```bash
npm install
npm run dev              # 本地开发预览
npm run validate:content # 校验全部期刊 JSON 与配图
npm run build            # 校验 + 类型检查 + 静态预渲染构建（输出到 dist/）
npm run preview          # 预览 dist/ 生产产物
```

## 部署指南（Coolify / Vercel）

- **构建命令**：`npm run build`
- **发布目录**：`dist`
- **环境变量（推荐配置以完善 SEO Canonical / Sitemap / RSS）**：
  - `VITE_SITE_URL=https://你的域名`
- **Coolify 静态站点（Nginx）路由建议**：确保开启 SPA fallback（`try_files $uri $uri/ /index.html;`），这样 `/article/:id` 会直接命中预渲染静态 HTML，动态标签路径 `/tags/:tag` 也能正常打开。

## 新增一期内容

1. 将新一期 5 张（或以上）4:3 插图放入 `public/images/issue-XXX-01.jpg` … `issue-XXX-05.jpg`。
2. 在 `src/content/issues/` 新增 `issue-XXX.json`（格式参考已有 `issue-005.json`，图片路径为 `/images/issue-XXX-01.jpg`）。
3. 运行 `npm run build` 校验并构建，推送到 `main` 分支即可自动部署。
