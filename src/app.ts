
import { Elysia } from 'elysia'
import { jwt } from '@elysiajs/jwt'
import { errorHandler } from './core/errors/error-handler'
import { loadControllers } from './core/utils/loader'
import { swagger } from "@elysiajs/swagger";
import { logger } from "@tqman/nice-logger";

const app = new Elysia()
  .use(errorHandler)
  app.use(
    swagger({
      path: "/dkrh/swagger",
    })
  );
  app.use(logger());
  /*.use(jwt({
    name: 'jwt',
    secret: 'SECRET_KEY'
  }))*/

await loadControllers(app, './src/api')

export default app
