
import { prisma } from '../../core/prisma/client'

export const userRepository = {
  all: () => prisma.user.findMany({
    include: {
      roles: {
        include: {
          role: {
            include: {
              permissions: { include: { permission: true } }
            }
          }
        }
      }
    }
  }),
  byId: (id) => prisma.user.findUnique({
    where: { id },
    include: {
      roles: {
        include: {
          role: {
            include: {
              permissions: { include: { permission: true } }
            }
          }
        }
      }
    }
  })
}
