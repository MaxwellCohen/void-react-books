export const layout = '!ft'

export default function EarlyHintsPage() {
  return (
    <main>
      <h1>early-hints</h1>
      <p>
        This path gets a hand-written <code>Link: rel=preload</code> header from routing.headers. The
        test also checks whether any page gets a 103 Early Hints response.
      </p>
    </main>
  )
}
