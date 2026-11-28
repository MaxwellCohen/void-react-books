import tailwindcss from '@tailwindcss/vite'
import { voidReact } from '@void/react/plugin'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig, type PluginOption } from 'vite'
import { imagetools } from 'vite-imagetools'
import { voidPlugin } from 'void'

// ANALYZE=1 npm run build writes a bundle report for the client build (feature-tests/bundle-analysis).
const analyze: PluginOption[] = process.env.ANALYZE
  ? (['treemap', 'raw-data'] as const).map((template) => ({
      ...visualizer({
        filename: `dist/stats.${template === 'treemap' ? 'html' : 'json'}`,
        template,
        gzipSize: true,
      }),
      applyToEnvironment: (env: { name: string }) => env.name === 'client',
    }))
  : []

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [voidPlugin(), voidReact(), tailwindcss(), imagetools(), ...analyze],
})
