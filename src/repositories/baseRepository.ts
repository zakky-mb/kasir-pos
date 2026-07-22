import { prisma } from '../lib/prisma';

export abstract class BaseRepository<T> {
  protected prisma = prisma;
  protected model: any;

  constructor(model: any) {
    this.model = model;
  }

  async findAll(page = 1, limit = 10, orderBy = {}, where = {}): Promise<{ data: T[], total: number }> {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.model.findMany({ skip, take: limit, orderBy, where }),
      this.model.count({ where })
    ]);
    return { data, total };
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findUnique({ where: { id } });
  }

  async create(data: any): Promise<T> {
    return this.model.create({ data });
  }

  async update(id: string, data: any): Promise<T> {
    return this.model.update({ where: { id }, data });
  }

  async delete(id: string): Promise<T> {
    return this.model.delete({ where: { id } });
  }
}
