import type { InferProps } from 'void'
import type { loader } from './caching.server'

export const layout = '!ft'

export default function CachingPage({ at }: InferProps<typeof loader>) {
  return (
    <main>
      <h1>caching</h1>
      <p>
        Rendered at <time data-testid="at">{at}</time>
      </p>
    </main>
  )
}
