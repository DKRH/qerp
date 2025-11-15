import { Elysia } from 'elysia';
import { readdirSync } from 'fs';
import path from 'path';

export const app = new Elysia();

app.get("/", () => "Hello Elysia").listen(3000);

const controllersPath = path.join(import.meta.dir, 'controllers');

for (const file of readdirSync(controllersPath)) {
  if (file.endsWith('.controller.ts') || file.endsWith('.controller.js')) {
    const module = await import(path.join(controllersPath, file));
    const controller = module.userController || module.default;
    app.use(controller);
  }
}
