import { defineHandler } from 'void'

// The server still runs the loader, but the component renders only in the browser.
export const ssr = false

export const loader = defineHandler(() => ({ at: new Date().toISOString() }))
