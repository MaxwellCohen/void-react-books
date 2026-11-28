export const layout = '!ft'

const ids = [
  'css-inlining',
  'font-optimization',
  'image-pipeline',
  'caching',
  'route-prefetching',
  'islands',
  'render-modes',
  'reactivity',
  'bundle-analysis',
  'third-party-scripts',
  'multi-host-deployment',
  'streaming-ssr',
  'early-hints',
]

export default function FeatureTestsIndex() {
  return (
    <main>
      <h1>Feature tests</h1>
      <ul>
        {ids.map((id) => (
          <li key={id}>
            <a href={`/feature-tests/${id}`}>{id}</a>
          </li>
        ))}
      </ul>
    </main>
  )
}
