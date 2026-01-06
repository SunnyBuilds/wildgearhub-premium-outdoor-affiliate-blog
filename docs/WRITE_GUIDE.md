# WildGearHub 内容维护指南
本文档旨��帮助内容创作者如何在 `WildGearHub` 静态 React 博客中添加、修改和删除文章。
## 1. 文章数据结构
目前所有文章数据都存储在 `src/data/blog-posts.ts` 文件中。每��文章都是一个对象，遵循以下接口定义：
```typescript
interface Post {
  slug: string;        // URL 唯一标识 (例如: best-winter-tents)
  title: string;       // 文章主标题
  description: string; // SEO 简短描述
  pubDate: string;     // 发布日期 (���式: YYYY-MM-DD)
  category: string;    // 分类 (例如: Camping Gear)
  tags: string[];      // 标签数组 (例如: ["Camping", "Winter"])
  heroImage: string;   // 封面图 URL
  excerpt: string;     // 列表页显示的��要
  content: string;     // 文章正文 (支持 HTML 标签)
  amazonLink: string;  // 亚��逊联盟链接
  pros: string[];      // 优点列表
  cons: string[];      // 缺点列表
}
```
## 2. 如何添加新文章
### 方法 A: 使用自动化脚本 (推荐)
在终端运行以下命令：
```bash
node scripts/new-post.mjs
```
脚本会提示您输入标题，并自动生成 slug 和日期，然后将模板追加到数据文件中。
### 方法 B: 手动添加
1. ���开 `src/data/blog-posts.ts`。
2. 在 `BLOG_POSTS` 数组中���制一个现有对象。
3. 修改字段内容。确保 `slug` 是全��唯一的。
4. 正文 `content` 字段请使用反引号 `` ` `` 以支持多行 HTML。
## 3. 图片指南
*   建议使用高质量的外部图床 (如 Unsplash) 或将图片���在项目的 `public/images/` 目录下。
*   封面图建议比例为 16:9 或 21:9。
## 4. 联盟链接
*   请确保 `amazonLink` 包含您的��整联盟 ID (Tag)。
*   所有链接都会自动添加 `rel="noopener noreferrer"` 以保证安全。
## 5. 部署
修改保存后，代码推送到 Git 仓库。Cloudflare Pages 会自动触发构建并更新您的静态网站。