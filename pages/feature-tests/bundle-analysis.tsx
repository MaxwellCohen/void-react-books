export const layout = '!ft'

export default function BundleAnalysisPage() {
  return (
    <main>
      <h1>bundle-analysis</h1>
      <p>
        Build-time: <code>ANALYZE=1 npm run build</code> runs rollup-plugin-visualizer and writes
        <code> dist/stats.html</code> and <code>dist/stats.json</code>.
      </p>
    </main>
  )
}
