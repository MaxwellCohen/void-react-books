import { defineHead } from 'void'

// A local stand-in for a third-party tag, loaded with `defer` so it never blocks parsing.
export const head = defineHead(() => ({
  title: 'third-party-scripts',
  script: [{ src: '/ft-third-party.js', defer: 'defer' }],
}))
