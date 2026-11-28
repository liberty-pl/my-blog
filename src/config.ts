/**
 * 站点配置 —— 把这里的内容改成你自己的信息即可。
 */
export const SITE = {
  /** 部署后的正式域名（用于 RSS、sitemap、canonical 链接） */
  url: 'https://blog.kazusama.top',
  /** 博客名称 */
  title: 'Camellia 的博客',
  /** 站点描述（SEO / RSS 使用） */
  description: '记录技术、生活与思考。',
  /** 你的名字 / 昵称 */
  author: 'Camellia',
  /** 首页的一句话简介 */
  bio: '一名热爱折腾的开发者，在这里写下学到的东西和一些想法。',
  /** 页面语言 */
  lang: 'zh-CN',
  /** 首页每页显示的文章数 */
  postsPerPage: 10,
};

/** 顶部导航 */
export const NAV = [
  { label: '首页', href: '/' },
  { label: '归档', href: '/archive/' },
  { label: '标签', href: '/tags/' },
  { label: '关于', href: '/about/' },
];

/** 社交链接（不需要的删掉即可） */
export const SOCIAL = [
  { label: 'GitHub', href: 'https://github.com/liberty-pl' },
  { label: 'Email', href: 'mailto:ptate1849@gmail.com' },
  { label: 'RSS', href: '/rss.xml' },
];
