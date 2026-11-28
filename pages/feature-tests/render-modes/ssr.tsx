import type { InferProps } from 'void'
import type { loader } from './ssr.server'

export const layout = '!ft'

export default function SsrModePage({ at }: InferProps<typeof loader>) {
  return (
    <main>
      <h1>SSR mode</h1>
      <time data-testid="at">{at}</time>
    </main>
  )
}
