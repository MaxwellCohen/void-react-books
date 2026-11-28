import { Suspense, use } from 'react'
import type { InferProps } from 'void'
import type { loader } from './streaming-ssr.server'

export const layout = '!ft'

function Slow({ value }: { value: Promise<string> }) {
  return <p data-testid="slow">{use(value)}</p>
}

export default function StreamingSsrPage({ fast, slow }: InferProps<typeof loader>) {
  return (
    <main>
      <h1>streaming-ssr</h1>
      <p data-testid="fast">{fast}</p>
      <Suspense fallback={<p data-testid="fallback">SLOW_LOADING</p>}>
        <Slow value={slow} />
      </Suspense>
    </main>
  )
}
