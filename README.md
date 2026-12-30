# 1,000 Ways to Change a Number

Interactive motion specimen showcasing 1,000 autonomous ways numbers animate across Light, Dark, and Christmas themes with viewport-virtualized rendering and live sidebar search previews.

## Local Development

```bash
npm install
npm run dev      # Start dev server on port 3000
npm test         # Run unit tests
npm run lint     # Type-check with TypeScript
npm run build    # Build static SPA into dist/
```

No API keys or runtime secrets are required for the static frontend.

## Deploying to Cloudflare

This repository is pre-configured for both **Cloudflare Pages** and **Cloudflare Workers with Static Assets** (`wrangler.jsonc`, `public/_redirects`, `public/_headers`, `public/favicon.svg`, and `.node-version` pinned to Node 22).

### Option 1: Cloudflare Pages (Git Integration or CLI)

1. Connect this repository in the Cloudflare dashboard under **Workers & Pages → Pages → Connect to Git**.
2. Use these build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build` (or `bun run build`)
   - **Build output directory**: `dist`
   - **Node version**: `22` (auto-detected from `.node-version`)
3. SPA routing (`public/_redirects`) and cache/security headers (`public/_headers`) are copied into `dist/` automatically.

Or deploy directly via CLI:

```bash
npm run build
npx wrangler pages deploy dist --project-name=thousand-ways-to-change-a-number
```

### Option 2: Cloudflare Workers with Static Assets

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` serves `./dist` directly from Cloudflare's edge with `"not_found_handling": "single-page-application"`.
