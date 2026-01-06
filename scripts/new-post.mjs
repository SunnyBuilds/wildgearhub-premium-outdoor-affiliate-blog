import fs from 'fs';
import path from 'path';
import readline from 'readline';
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
const POSTS_PATH = path.join(process.cwd(), 'src/data/blog-posts.ts');
const prompt = (query) => new Promise((resolve) => rl.question(query, resolve));
async function main() {
  console.log('--- WildGearHub New Post Generator ---');
  const title = await prompt('Post Title: ');
  const category = await prompt('Category (e.g., Camping Gear): ');
  const tagsStr = await prompt('Tags (comma separated): ');
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const date = new Date().toISOString().split('T')[0];
  const tags = tagsStr.split(',').map(t => t.trim());
  const newPost = `
  {
    slug: "${slug}",
    title: "${title}",
    description: "Brief SEO description for ${title}",
    pubDate: "${date}",
    category: "${category}",
    tags: ${JSON.stringify(tags)},
    heroImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    excerpt: "Quick summary of the gear review...",
    amazonLink: "https://amazon.com/dp/CHANGE_ME",
    pros: ["Feature 1", "Feature 2"],
    cons: ["Drawback 1"],
    content: \`
      <p>Start writing your professional review here...</p>
      <h2>Performance</h2>
      <p>Detailed field test results...</p>
    \`
  },`;
  let content = fs.readFileSync(POSTS_PATH, 'utf8');
  // Insert before the last closing bracket of the array
  const lastBracketIndex = content.lastIndexOf('];');
  if (lastBracketIndex === -1) {
    console.error('Could not find the end of BLOG_POSTS array in src/data/blog-posts.ts');
    process.exit(1);
  }
  const updatedContent = content.slice(0, lastBracketIndex) + newPost + content.slice(lastBracketIndex);
  fs.writeFileSync(POSTS_PATH, updatedContent);
  console.log(`\nSuccess! New post template for "${title}" added to data file.`);
  console.log(`Slug: ${slug}`);
  rl.close();
}
main();