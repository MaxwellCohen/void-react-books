import type { ReactNode } from 'react'

// Bare layout for /feature-tests/*: no app CSS, fonts or providers, so each test page
// only carries what its feature adds.
export default function FeatureTestsLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', margin: '2rem auto', maxWidth: '48rem', padding: '0 1rem' }}>
      <p>
        <a href="/feature-tests">Feature tests</a> · <a href="/">Books</a>
      </p>
      {children}
    </div>
  )
}
