
import { Elysia, t } from 'elysia'
import { prisma } from '@/core/prisma/client'
import { authService } from '@/core/auth/auth.service'

export default new Elysia({ prefix: '/auth' })
  .post('/register', async ({ body }) => {
    const hashed = await Bun.password.hash(body.password)
    return prisma.user.create({ data: { ...body, password: hashed } })
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String(),
      password: t.String()
    })
  })
  .post('/login', async ({ body, jwt }) => {
    const user = await authService.validateUser(body.email, body.password)
    if (!user) throw new Error("Invalid credentials")
    return {
      token: await jwt.sign({ sub: user.id })
    }
  }, {
    body: t.Object({
      email: t.String(),
      password: t.String()
    })
  })
