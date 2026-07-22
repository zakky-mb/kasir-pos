import { prisma } from '../../lib/prisma';

export class RoleRepository {
  async findAll() { return prisma.role.findMany({ include: { permissions: { include: { permission: true } } } }); }
  async create(data: any, permissionIds: string[]) {
    return prisma.role.create({
      data: {
        ...data,
        permissions: {
          create: permissionIds.map(pid => ({ permissionId: pid }))
        }
      }
    });
  }
}
