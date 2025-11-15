
import { userRepository } from './user.repository'
import { prisma } from '../../core/prisma/client'

export const userService = {
  create: (data) => prisma.user.create({ data }),
  all: () => userRepository.all(),
  detail: (id) => userRepository.byId(id),
  assignRoles: (userId, roleIds) =>
    prisma.userRole.createMany({
      data: roleIds.map(r => ({ userId, roleId: r })),
      skipDuplicates: true
    })
}
