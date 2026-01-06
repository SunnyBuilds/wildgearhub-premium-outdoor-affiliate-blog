# WildGearHub

A high-performance, full-stack application foundation built on Cloudflare's edge network, utilizing Hono, React, and modern UI primitives.

[cloudflarebutton]

## Overview

WildGearHub is a production-ready template designed for speed and scalability. It leverages Cloudflare Workers for its backend, Cloudflare Assets for its frontend, and provides a seamless developer experience using Bun, Vite, and Shadcn UI.

## Key Features

- **Edge Computing**: Powered by Cloudflare Workers and Hono for ultra-low latency API responses.
- **Modern Frontend**: Built with React 18, Vite, and Tailwind CSS for a responsive, high-performance UI.
- **Robust UI Components**: Pre-configured with Radix UI and Shadcn UI components.
- **Type Safety**: End-to-end TypeScript integration across both worker and frontend code.
- **State Management**: Optimized data fetching with TanStack Query (React Query) and state management with Zustand and Immer.
- **Workflow Ready**: Designed to integrate with Cloudflare Workflows for long-running processes.
- **Developer Experience**: Fast refreshes with Vite and streamlined dependency management with Bun.

## Technology Stack

- **Runtime**: [Bun](https://bun.sh/)
- **Frontend**: React 18, Vite, React Router 6
- **Styling**: Tailwind CSS, Lucide Icons, Framer Motion
- **API Framework**: [Hono](https://hono.dev/)
- **Deployment**: [Cloudflare Workers & Assets](https://workers.cloudflare.com/)
- **Validation**: Zod
- **Forms**: React Hook Form

## Getting Started

### Prerequisites

Ensure you have the following installed:
- [Bun](https://bun.sh/) (Required for package management and scripts)
- [Cloudflare Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (For local development and deployment)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```

### Development

Start the development server:
```bash
bun run dev
```

This will launch the Vite development server for the frontend and proxy API requests to your local Hono worker.

### Project Structure

- `src/`: React frontend application
  - `components/`: UI components and layout structures
  - `hooks/`: Custom React hooks
  - `pages/`: Application views and routing
- `worker/`: Cloudflare Worker source code
  - `index.ts`: Worker entry point and core logic
  - `userRoutes.ts`: Define your custom API endpoints here
- `shared/`: (Optional) Shared types and utilities between frontend and backend
- `wrangler.jsonc`: Cloudflare configuration

## Deployment

Deploying your application to the edge is straightforward with Cloudflare.

### One-Click Deploy

[cloudflarebutton]

### Manual Deployment

1. Build the frontend and deploy via Wrangler:
   ```bash
   bun run deploy
   ```

This command will bundle your React application into the `dist` folder and deploy both the assets and the worker logic to your Cloudflare account.

## Scripts

- `bun run dev`: Start local development server
- `bun run build`: Build the frontend for production
- `bun run deploy`: Build and deploy to Cloudflare
- `bun run lint`: Run ESLint for code quality checks
- `bun run preview`: Preview the production build locally

## License

Refer to the project repository for licensing information.

---
*Powered by Cloudflare Workers and Assets*