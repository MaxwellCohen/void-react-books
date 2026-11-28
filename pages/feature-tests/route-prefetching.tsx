import { Link } from '@void/react'

export const layout = '!ft'

export default function RoutePrefetchingPage() {
  return (
    <main>
      <h1>route-prefetching</h1>
      <Link data-testid="link" href="/feature-tests/prefetch-target" prefetch="hover">
        Go to the prefetch target
      </Link>
    </main>
  )
}
