export const layout = '!ft'

export default function RenderModesPage() {
  return (
    <main>
      <h1>render-modes</h1>
      <ul>
        <li>
          <a href="/feature-tests/render-modes/ssr">SSR on every request</a>
        </li>
        <li>
          <a href="/feature-tests/render-modes/client">Client-only (ssr = false)</a>
        </li>
      </ul>
    </main>
  )
}
