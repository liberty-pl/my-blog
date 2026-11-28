# 我的博客

基于 [Astro](https://astro.build) 的个人博客，主题自写，极简文字风。

## 功能

- 📝 Markdown / MDX 写作，支持草稿
- 🌗 亮色 / 暗色模式（跟随系统，可手动切换）
- 🎨 代码高亮（Shiki 双主题）+ 一键复制
- 📑 文章目录（宽屏侧边吸附，窄屏折叠）、阅读时长、上一篇 / 下一篇
- 🏷️ 标签、归档、分页
- 🔍 全文搜索（Pagefind，纯静态，支持中文）
- 📡 RSS、sitemap、robots.txt、Open Graph

## 快速开始

```bash
pnpm install     # 安装依赖
pnpm dev         # 本地开发 http://localhost:4321
pnpm build       # 构建到 dist/（包含搜索索引）
pnpm preview     # 预览构建结果
```

> 搜索功能依赖构建时生成的索引，`pnpm dev` 下不可用，请用 `pnpm build && pnpm preview` 体验。

## 个性化

| 要改什么             | 改哪里                       |
| -------------------- | ---------------------------- |
| 博客名、作者、简介、域名 | `src/config.ts` 中的 `SITE`  |
| 导航菜单 / 社交链接   | `src/config.ts` 中的 `NAV` / `SOCIAL` |
| 关于页               | `src/pages/about.md`         |
| 配色、字体           | `src/styles/global.css` 顶部变量 |
| 网站图标             | `public/favicon.svg`         |

## 写文章

在 `src/content/posts/` 下新建 `xxx.md`，文件名即链接 `/posts/xxx/`：

```yaml
---
title: 文章标题
description: 一句话摘要
date: 2026-11-28
tags: [标签1, 标签2]
draft: false
---

正文……
```

详细说明见示例文章 [写作指南](src/content/posts/writing-guide.md)。

## 目录结构

```
src/
├── config.ts            # 站点配置
├── content.config.ts    # 文章 schema
├── content/posts/       # ✍️ 文章
├── components/          # 组件
├── layouts/             # 布局
├── pages/               # 路由页面
├── styles/global.css    # 全局样式
└── utils/posts.ts       # 文章工具函数
```

## 部署

`pnpm build` 后 `dist/` 即为纯静态站点，可部署到任意静态托管：

- **Vercel / Netlify / Cloudflare Pages**：导入仓库，构建命令 `pnpm build`，输出目录 `dist`
- **GitHub Pages**：参考 [Astro 部署文档](https://docs.astro.build/en/guides/deploy/github/)

部署前记得把 `src/config.ts` 里的 `url` 改成你的真实域名。
