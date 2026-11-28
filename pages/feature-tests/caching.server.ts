import { defineHandler } from 'void'

// Cache-Control for this path comes from routing.headers in void.config.ts.
export const loader = defineHandler(() => ({ at: new Date().toISOString() }))
