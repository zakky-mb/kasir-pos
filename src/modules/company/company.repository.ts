import { prisma } from '../../lib/prisma';
import { Company } from '../../../generated/prisma/client';

export class CompanyRepository {
  async findOne(): Promise<Company | null> {
    return prisma.company.findFirst();
  }
  async update(id: string, data: any): Promise<Company> {
    return prisma.company.update({ where: { id }, data });
  }
}
