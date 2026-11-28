import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button data-testid="island" onClick={() => setCount((c) => c + 1)} type="button">
      Island clicks: {count}
    </button>
  )
}
