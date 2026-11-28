---
title: 写作指南：如何在这个博客发布文章
description: 新建文章、frontmatter 字段说明，以及支持的 Markdown 语法一览。
date: 2026-11-27
tags: [指南, Markdown]
---

这篇文章既是写作说明，也是 Markdown 样式的展示页。

## 新建一篇文章

在 `src/content/posts/` 目录下新建一个 `.md`（或 `.mdx`）文件即可。**文件名就是文章链接**，建议使用英文和短横线，例如：

```text
src/content/posts/my-first-post.md  →  /posts/my-first-post/
```

也可以用文件夹组织文章，把图片和文章放在一起：

```text
src/content/posts/trip-to-japan/
├── index.md       →  /posts/trip-to-japan/
└── cover.jpg
```

### Frontmatter 字段

每篇文章开头需要一段 YAML 元信息：

```yaml
---
title: 文章标题            # 必填
description: 一句话摘要     # 可选，显示在列表与 SEO 中
date: 2026-11-28           # 必填，发布日期
updated: 2026-12-01        # 可选，更新日期
tags: [前端, Astro]        # 可选，标签
cover: ./cover.jpg         # 可选，封面图（相对路径）
draft: true                # 可选，草稿只在开发模式下可见
---
```

| 字段          | 类型       | 必填 | 说明                         |
| ------------- | ---------- | ---- | ---------------------------- |
| `title`       | string     | ✅   | 文章标题                     |
| `date`        | date       | ✅   | 发布日期，决定排序           |
| `description` | string     |      | 摘要                         |
| `updated`     | date       |      | 最后更新日期                 |
| `tags`        | string[]   |      | 标签列表                     |
| `cover`       | image      |      | 封面图，会自动优化           |
| `draft`       | boolean    |      | 为 `true` 时不会出现在线上   |

## Markdown 语法展示

### 文本

普通段落里可以有 **粗体**、*斜体*、~~删除线~~、`行内代码`、[链接](https://astro.build)，以及键盘按键 <kbd>⌘</kbd> + <kbd>K</kbd>。

> 这是一段引用。好的文字，应当像玻璃一样透明，让读者透过它看到思想本身。

### 列表

- 无序列表项
- 另一项
  - 嵌套项
  - 再一项

1. 有序列表
2. 第二步
3. 第三步

- [x] 已完成的任务
- [ ] 未完成的任务

### 代码

代码块支持语法高亮，并会随亮/暗主题切换配色。鼠标移上去可以看到「复制」按钮：

```ts
interface Post {
  title: string;
  date: Date;
  tags: string[];
}

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.date.getTime() - a.date.getTime());
}
```

```python
def fib(n: int) -> int:
    """返回第 n 个斐波那契数"""
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print([fib(i) for i in range(10)])
```

```bash
# 本地开发
pnpm dev

# 构建并预览
pnpm build && pnpm preview
```

---

### 图片

把图片放在文章同目录下，用相对路径引用即可，Astro 会自动压缩优化：

```md
![图片说明](./photo.jpg)
```

也可以把图片放在 `public/` 目录下，然后用 `/images/xxx.png` 这样的绝对路径引用。

## 发布

写完之后运行 `pnpm build`，`dist/` 目录就是可以部署的完整静态网站。
