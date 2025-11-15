import { Elysia, t } from 'elysia';
import { userRepository } from '@/repositories/user.repository';

export const userController = new Elysia({ prefix: '/user' })

  .get('/', async () => {
    return await userRepository.getAll();
  })

  .get('/:id', async ({ params }) => {
    return await userRepository.getById(Number(params.id));
  })

  .post(
    '/',
    async ({ body }) => {
      return await userRepository.create(body);
    },
    {
      body: t.Object({
        name: t.String(),
        email: t.String()
      })
    }
  )

  .put('/:id', async ({ params, body }) => {
    return await userRepository.update(Number(params.id), body);
  })

  .delete('/:id', async ({ params }) => {
    return await userRepository.delete(Number(params.id));
  });
