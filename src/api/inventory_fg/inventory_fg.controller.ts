
import { Elysia, t } from 'elysia'

export default new Elysia({ prefix: '/inventory-fg' })
  .post('/', async ({ body }) => {
    //const hashed = await Bun.password.hash(body.password)
    return body;//prisma.user.create({ data: { ...body, password: hashed } })
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String(),
      password: t.String()
    })
  })