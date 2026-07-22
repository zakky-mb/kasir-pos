import { prisma } from '../../lib/prisma';
import { User } from '../../../generated/prisma/client';

export class UserRepository {
  async findAll() {
    return prisma.user.findMany({ include: { roleRel: true } });
  }

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id }, include: { roleRel: true } });
  }

  async create(data: any): Promise<User> {
    return prisma.user.create({ data });
  }

  async update(id: string, data: any): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }

  async delete(id: string): Promise<User> {
    return prisma.user.delete({ where: { id } });
  }
}
