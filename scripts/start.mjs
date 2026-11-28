// Starts the production Node server that `vite build` writes (target: "node").
// Kept as a wrapper so the process command line is `node scripts/start.mjs`.
await import('../dist/ssr/index.js')
