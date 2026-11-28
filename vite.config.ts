import tailwindcss from '@tailwindcss/vite'
import { voidReact } from '@void/react/plugin'
import { defineConfig } from 'vite'
import { voidPlugin } from 'void'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [voidPlugin(), voidReact(), tailwindcss()],
})
