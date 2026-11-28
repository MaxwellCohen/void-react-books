import { defineConfig } from '@playwright/test'

const PORT = Number(process.env.PORT || 4310)

// run.mjs runs the "browser" specs against the production server, then the "build" specs
// (which rebuild the app) after the server has stopped.
export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  workers: 1,
  timeout: 600_000,
  reporter: [['list'], ['json', { outputFile: process.env.FT_REPORT || 'report.json' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    launchOptions: { executablePath: '/home/maxc/.local/bin/google-chrome' },
  },
})
