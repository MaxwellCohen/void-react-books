import { defineHandler, defineHead } from 'void'
import type { InferProps } from 'void'
import { getBooksCount, getBooksPage } from '@/features/book/book-queries.server'
import { toBookFilters, toBookQuery } from '@/features/book/book-utils'
import { waitForApiDelay } from '@/lib/api-delay'
import { searchParamsFromUrl } from '@/lib/search-schema'
import { getApiDelayMs } from '@/lib/url-state'

export type Props = InferProps<typeof loader>

export const loader = defineHandler(async (c) => {
  const searchParams = searchParamsFromUrl(new URL(c.req.url))
  await waitForApiDelay(getApiDelayMs(searchParams))
  const query = toBookQuery(searchParams)
  const [books, totalResults] = await Promise.all([
    getBooksPage(query),
    getBooksCount(toBookFilters(query)),
  ])
  return { books, searchParams, totalResults }
})

export const head = defineHead(() => ({ title: 'Books · Void Books' }))
