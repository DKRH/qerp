import { prisma } from '@/prisma/client';

export const userRepository = {
  getAll: () => prisma.user.findMany(),

  getById: (id: number) =>
    prisma.user.findUnique({ where: { id } }),

  create: (data: any) =>
    prisma.user.create({ data }),

  update: (id: number, data: any) =>
    prisma.user.update({
      where: { id },
      data,
    }),

  delete: (id: number) =>
    prisma.user.delete({ where: { id } }),
};
