import type { InferProps } from 'void'
import type { loader } from './prefetch-target.server'

export const layout = '!ft'

export default function PrefetchTargetPage({ at }: InferProps<typeof loader>) {
  return (
    <main>
      <h1 data-testid="target">prefetch target</h1>
      <p>Loaded at {at}</p>
    </main>
  )
}
