import { defineConfig } from 'void/config'

const description =
  'Browse two million Goodreads books with Void, server-rendered search, and URL-driven filters.'

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||((t==="system"||!t)&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`

export default defineConfig({
  // Node.js server build: `vite build` writes dist/ssr/index.js (run with `npm start`).
  // VOID_TARGET=cloudflare|bun builds the other hosts (feature-tests/multi-host-deployment).
  target: (process.env.VOID_TARGET as 'node' | 'cloudflare' | undefined) ?? 'node',
  head: {
    title: 'Void Books',
    htmlAttrs: { lang: 'en' },
    bodyAttrs: {
      class: 'bg-surface text-black antialiased dark:bg-surface-dark dark:text-white',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'description', content: description },
      { property: 'og:description', content: description },
      { property: 'og:site_name', content: 'Void Books' },
      { property: 'og:title', content: 'Void Books' },
      { property: 'og:type', content: 'website' },
    ],
    link: [
      { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
    ],
    script: [{ innerHTML: themeScript }],
  },
  // Google Fonts are added per request in middleware/02.head.ts so /feature-tests stays self-hosted.
  routing: {
    headers: {
      '/feature-tests/caching': ['Cache-Control: public, max-age=4, s-maxage=4'],
      '/feature-tests/early-hints': [
        'Link: </ft-third-party.js>; rel=preload; as=script, </icon.svg>; rel=preload; as=image',
      ],
    },
  },
})
