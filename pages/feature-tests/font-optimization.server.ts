import fontUrl from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url'
import { defineHead } from 'void'

// Void's head() adds the preload; Fontsource self-hosts the font files and sets font-display.
export const head = defineHead(() => ({
  title: 'font-optimization',
  link: [{ rel: 'preload', href: fontUrl, as: 'font', type: 'font/woff2', crossorigin: 'anonymous' }],
}))
