import { defineMiddleware } from 'void'

// On `target: "node"` the `/[id]` page matches root files such as `/icon.svg`, and Void
// skips its static-asset fallback once a page loader returns 404. Serve files copied from
// public/ (any root path with a file extension) from the client build before routing.
export default defineMiddleware(async (c, next) => {
  const assets = (c.env as { ASSETS?: { fetch(request: Request): Promise<Response> } } | undefined)
    ?.ASSETS
  const path = c.req.path
  if (assets && (c.req.method === 'GET' || c.req.method === 'HEAD') && /^\/[^/]+\.[a-z0-9]+$/i.test(path)) {
    const response = await assets.fetch(c.req.raw)
    if (response.ok) return response
    await response.body?.cancel()
  }
  await next()
})
