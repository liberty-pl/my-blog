import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** 获取所有文章（生产环境过滤草稿），按日期倒序 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 文章链接 */
export const postUrl = (post: Post) => `/posts/${post.id}/`;

/** 标签链接 */
export const tagUrl = (tag: string) => `/tags/${tag}/`;

/** 2026-11-28 格式 */
export function formatDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** 预估阅读时长（分钟）：中文约 400 字/分钟，英文约 200 词/分钟 */
export function readingTime(body = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, ''); // 忽略代码块
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = text
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter((w) => /\w/.test(w)).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** 统计标签及其文章数，按数量倒序 */
export function getTags(posts: Post[]): [string, number][] {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) map.set(tag, (map.get(tag) ?? 0) + 1);
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
