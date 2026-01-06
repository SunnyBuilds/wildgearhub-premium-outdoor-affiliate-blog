# WildGearHub - Premium Outdoor Affiliate Blog
High-performance, SEO-optimized Amazon Affiliate blog template built with React, Tailwind CSS, and Framer Motion.
## 🚀 Deployment Instructions (Cloudflare Pages)
WildGearHub is designed for seamless static hosting on Cloudflare Pages.
### 1. Build Requirements
- **Node.js**: Version 18 or higher (Recommended: 20+)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
### 2. Cloudflare Pages Setup Steps
1. Log in to the Cloudflare Dashboard and navigate to **Workers & Pages**.
2. Click **Create Application** -> **Pages** -> **Connect to Git**.
3. Select your repository.
4. In the **Build settings** section, configure the following:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Click **Save and Deploy**.
### 3. Environment Variables
No specific environment variables are required for basic static functionality. For affiliate links, modify `src/data/blog-posts.ts` directly.
## 📁 Project Architecture
- **Static Content**: All blog data is managed in `src/data/blog-posts.ts`.
- **UI Components**: Built using `shadcn/ui` primitives.
- **Routing**: Client-side routing with `react-router-dom`.
## 🛠 Tech Stack
- Vite + React 18
- Tailwind CSS (Premium Outdoor Palette)
- Lucide React (Icons)
- Framer Motion (Interactions)
- Radix UI (Primitives)