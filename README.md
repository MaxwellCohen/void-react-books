# Void Books (React)

> `main` now builds for Cloudflare Workers (the Void default) and deploys with `void deploy`; see [Deploy](#deploy). Notes below about `target: "node"` and `npm start` describe the earlier local Node build.

The Books demo on [Void](https://void.cloud) 1.12 Pages mode with the React adapter (`@void/react`).
Book list at `/` (search, filters, pagination in the URL), detail at `/<id>`. Markup, styles, data
layer and preview catalog come from `vike-books`.

## Run

```sh
npm install
npm run dev          # Vite dev server on http://localhost:4310
npm run build        # vite build -> dist/ssr (Node server) + dist/client (assets)
PORT=4310 npm start  # serve the production build
```

`void.config.ts` sets `target: "node"`, so `vite build` writes a standalone Hono server
(`dist/ssr/index.js`, run through `scripts/start.mjs`) instead of the default Cloudflare Worker.

## Data

- `POSTGRES_URL` set: queries Postgres (Neon serverless driver + Drizzle, `src/lib/db`).
- Unset: uses the built-in preview catalog (`src/features/book/data`, `book-preview-catalog.ts`).
- `API_DELAY_MS`: optional artificial loader delay.

Copy `env.example` to `.env` (`npm start` loads it with `--env-file-if-exists`). The file is named
`env.example` without the leading dot because Void's env plugin refuses to build when any dotenv
file other than `.env` (including `.env.example`) exists.

## Layout

- `pages/layout.tsx`: root layout (sidebar, header, search).
- `pages/index.tsx` + `index.server.ts`: list page and its `loader`/`head`.
- `pages/[id].tsx` + `[id].server.ts`: detail page; unknown ids return `c.notFound()`.
- `pages/_not-found.tsx`, `pages/_error.tsx`: error boundaries rendered inside the layout.
- `void.config.ts`: target, site-wide head (fonts, theme script, body classes).
- `middleware/01.public-files.ts`: serves `public/` root files (`/icon.svg`) before routing, because
  on the Node target the `/[id]` page otherwise shadows them with a 404.

## Deploy

`main` deploys to Cloudflare Workers at https://void-react-books.to-email-max.workers.dev with
`void deploy` from `.github/workflows/void-deploy.yml` on every push. The workflow needs the
`CLOUDFLARE_API_TOKEN` and `POSTGRES_URL` secrets and the `CLOUDFLARE_ACCOUNT_ID` variable.
`POSTGRES_URL` is stored as a Worker secret; without it the app shows the preview catalog.
