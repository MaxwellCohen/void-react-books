import { defineHandler, defineHead } from 'void'
import type { InferProps } from 'void'
import { getBookById } from '@/features/book/book-queries.server'
import { waitForApiDelay } from '@/lib/api-delay'
import { getApiDelayMs, parseSearchParams } from '@/lib/url-state'

export type Props = InferProps<typeof loader>

// The book is awaited so unknown ids return a real HTTP 404 (rendered by pages/_not-found.tsx).
export const loader = defineHandler(async (c) => {
  const search = parseSearchParams(c.req.query())
  await waitForApiDelay(getApiDelayMs(search))
  const book = await getBookById(c.req.param('id')!)
  if (!book) return c.notFound()
  return { book }
})

export const head = defineHead<Props>((_c, { book }) => ({ title: `${book.title} · Void Books` }))
