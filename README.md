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

This repository is pre-configured for both **Cloudflare Workers with Static Assets** and **Cloudflare Pages** (`wrangler.jsonc`, `public/_headers`, `public/favicon.svg`, and `.node-version` pinned to Node 22).

### Option 1: Cloudflare Workers with Static Assets (Recommended)

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` serves `./dist` directly from Cloudflare's edge with `"not_found_handling": "single-page-application"`. No `_redirects` file is needed (and adding `/* /index.html 200` triggers an infinite-loop validation error `100324` on Workers Static Assets).

### Option 2: Cloudflare Pages (Git Integration or CLI)

1. Connect this repository in the Cloudflare dashboard under **Workers & Pages → Pages → Connect to Git**.
2. Use these build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build` (or `bun run build`)
   - **Build output directory**: `dist`
   - **Node version**: `22` (auto-detected from `.node-version`)
3. Cloudflare Pages automatically falls back to `index.html` for SPA routes when no `404.html` is present, and `public/_headers` is copied into `dist/` automatically.

Or deploy directly via CLI:

```bash
npm run build
npx wrangler pages deploy dist --project-name=animation-library
```
