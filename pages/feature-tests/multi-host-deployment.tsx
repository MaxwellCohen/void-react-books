export const layout = '!ft'

export default function MultiHostPage() {
  return (
    <main>
      <h1>multi-host-deployment</h1>
      <p>
        Build-time: <code>target</code> in void.config.ts (read from <code>VOID_TARGET</code>) builds
        for node (<code>dist/ssr</code>), bun (<code>dist/ssr</code>) and cloudflare
        (<code>.cloudflare/output/v1</code>).
      </p>
    </main>
  )
}
