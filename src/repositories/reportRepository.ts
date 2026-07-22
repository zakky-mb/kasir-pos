import { prisma } from '../lib/prisma';

export class ReportRepository {
  async getSalesAggregation(where: any) {
    return prisma.transaction.aggregate({
      where,
      _sum: { totalAmount: true },
      _count: { id: true },
    });
  }

  async getTransactions(where: any, skip: number, take: number) {
    return prisma.transaction.findMany({
      where,
      skip,
      take,
      include: { outlet: true, customer: true, employee: true },
      orderBy: { createdAt: 'desc' }
    });
  }

  async getTransactionCount(where: any) {
    return prisma.transaction.count({ where });
  }
}
