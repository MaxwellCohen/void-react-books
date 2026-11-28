import Counter from './_counter' with { island: 'load' }
import StaticNote from './_static-note'

export const layout = '!ft'

export default function IslandsPage() {
  return (
    <main>
      <h1>islands</h1>
      <StaticNote />
      <Counter />
    </main>
  )
}
