
import { Elysia } from 'elysia'

export const errorHandler = new Elysia({ name: "error-handler" })
  .onError(({ error }) => {
    const err = error as unknown as Error;
    return { error: err.message };
  });
