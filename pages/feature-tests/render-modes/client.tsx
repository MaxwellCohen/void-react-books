import type { InferProps } from 'void'
import type { loader } from './client.server'

export const layout = '!ft'

export default function ClientModePage({ at }: InferProps<typeof loader>) {
  return (
    <main>
      <h1 data-testid="client-marker">CLIENT_ONLY_MARKER</h1>
      <time data-testid="at">{at}</time>
    </main>
  )
}
