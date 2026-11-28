import { defineConfig } from 'void/config'

const description =
  'Browse two million Goodreads books with Void, server-rendered search, and URL-driven filters.'

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||((t==="system"||!t)&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`

export default defineConfig({
  // Default Void target: Cloudflare Workers, deployed with `void deploy`.
  cloudflare: { name: 'void-react-books', workers_dev: true, preview_urls: false, routes: [] },
  worker: { compatibility_date: '2026-11-01', compatibility_flags: ['nodejs_compat'] },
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
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap',
      },
    ],
    script: [{ innerHTML: themeScript }],
  },
})
