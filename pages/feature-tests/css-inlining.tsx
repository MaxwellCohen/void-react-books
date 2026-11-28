// Manual: Vite's `?inline` query returns the CSS as a string, and React 19 hoists a
// `<style href precedence>` into <head> during SSR. No <link rel=stylesheet> is emitted for it.
import css from './_inline.css?inline'

export const layout = '!ft'

export default function CssInliningPage() {
  return (
    <main>
      <style href="ft-inline-css" precedence="default">
        {css}
      </style>
      <h1>css-inlining</h1>
      <div className="ft-inline-box" data-testid="box">
        Styled by inline CSS.
      </div>
    </main>
  )
}
