
import { prisma } from '../core/prisma/client'

export const requireRole = (roleName) =>
  async ({ user }) => {
    const roles = await prisma.userRole.findMany({
      where: { userId: user.sub },
      include: { role: true }
    })
    if (!roles.some(r => r.role.name === roleName))
      throw new Error("Forbidden")
  }

export const requirePermission = (permName) =>
  async ({ user }) => {
    const roles = await prisma.userRole.findMany({
      where: { userId: user.sub },
      include: {
        role: {
          include: {
            permissions: { include: { permission: true } }
          }
        }
      }
    })
    const has = roles.some(r =>
      r.role.permissions.some(p => p.permission.name === permName)
    )
    if (!has) throw new Error("Forbidden")
  }
