import { execFile } from 'node:child_process'
import { type Locator, test } from '@playwright/test'

export const ROOT = new URL('..', import.meta.url).pathname
export const BASE = `http://localhost:${process.env.PORT || 4310}`

/** Record a one-line evidence string; run.mjs copies it into results.json. */
export function evidence(text: string) {
  test.info().annotations.push({ type: 'evidence', description: text })
}

/** Wait until React has hydrated an element (React attaches __reactProps$* to hydrated nodes). */
export async function waitForHydrated(locator: Locator) {
  await locator.waitFor()
  await locator.page().waitForFunction(
    (el) => !!el && Object.keys(el).some((k) => k.startsWith('__reactProps')),
    await locator.elementHandle(),
  )
}

/** Run a command in the repo and return its combined output; throws with the tail on failure. */
export async function run(cmd: string, args: string[], env: Record<string, string> = {}) {
  const result = await new Promise<{ code: number; out: string }>((resolve) => {
    execFile(cmd, args, { cwd: ROOT, env: { ...process.env, ...env }, maxBuffer: 64 * 1024 * 1024 }, (err, stdout, stderr) =>
      resolve({ code: err ? Number((err as { code?: number }).code ?? 1) : 0, out: `${stdout}\n${stderr}` }),
    )
  })
  if (result.code !== 0) throw new Error(`${cmd} ${args.join(' ')} failed:\n${result.out.slice(-3000)}`)
  return result.out
}
