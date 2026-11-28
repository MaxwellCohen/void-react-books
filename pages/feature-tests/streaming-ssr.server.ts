import { defer, defineHandler } from 'void'

export const loader = defineHandler(() => ({
  fast: 'FAST_VALUE',
  slow: defer(async () => {
    await new Promise((resolve) => setTimeout(resolve, 2000))
    return `SLOW_VALUE_${Date.now()}`
  }),
}))
