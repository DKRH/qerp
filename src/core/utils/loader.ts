
import { readdir } from 'fs/promises'
import path from 'path'
import type { Elysia } from "elysia";

export const loadControllers = async (app: Elysia, dir: string) => {
  const files = await readdir(dir, { recursive: true })
  for (const f of files) {
    if (f.endsWith('.controller.ts')) {
      const mod = await import(path.join(process.cwd(), dir, f))
      app.use(mod.default)
    }
  }
}
