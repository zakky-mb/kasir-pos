import { prisma } from '../../lib/prisma';

export class PermissionRepository {
  async findAll() { return prisma.permission.findMany(); }
  async create(data: any) { return prisma.permission.create({ data }); }
}
