import { signal } from '@preact/signals-react'
import { useEffect, useRef } from 'react'

export const layout = '!ft'

const count = signal(0)

export default function ReactivityPage() {
  const renders = useRef(0)
  const rendersEl = useRef<HTMLSpanElement>(null)
  renders.current += 1

  // Write the counter straight to the DOM so showing it never causes a render.
  useEffect(() => {
    if (rendersEl.current) rendersEl.current.textContent = String(renders.current)
  })

  return (
    <main>
      <h1>reactivity</h1>
      {/* Passing the signal itself (not count.value) binds it to the Text node. */}
      <p>
        Count: <span data-testid="count">{count}</span>
      </p>
      <p>
        Renders: <span data-testid="renders" ref={rendersEl} />
      </p>
      <button data-testid="inc" onClick={() => count.value++} type="button">
        Increment
      </button>
    </main>
  )
}
