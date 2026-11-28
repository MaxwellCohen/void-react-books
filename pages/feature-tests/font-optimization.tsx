import '@fontsource-variable/geist/wght.css'

export const layout = '!ft'

export default function FontOptimizationPage() {
  return (
    <main style={{ fontFamily: "'Geist Variable', sans-serif" }}>
      <h1>font-optimization</h1>
      <p data-testid="text">Self-hosted Geist from Fontsource.</p>
    </main>
  )
}
