import { defineMiddleware } from 'void'

// The Books pages use Google Fonts like the other ports. /feature-tests is left out so the
// font-optimization test can prove the self-hosted font makes no Google requests.
const googleFonts = [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap',
  },
]

export default defineMiddleware(async (c, next) => {
  if (!c.req.path.startsWith('/feature-tests')) {
    const defaults = c.get('headDefaults') ?? {}
    c.set('headDefaults', { ...defaults, link: [...(defaults.link ?? []), ...googleFonts] })
  }
  await next()
})
