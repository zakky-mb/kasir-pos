import { ReportRepository } from '../repositories/reportRepository';

export class ReportService {
  private repo = new ReportRepository();

  async getSales(user: any, filters: any) {
    const where = this.buildWhereClause(user, filters);
    return this.repo.getSalesAggregation(where);
  }

  async getTransactions(user: any, filters: any, page: number, limit: number) {
    const where = this.buildWhereClause(user, filters);
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        this.repo.getTransactions(where, skip, limit),
        this.repo.getTransactionCount(where)
    ]);
    return { data, total };
  }

  private buildWhereClause(user: any, filters: any) {
    let where: any = {};
    if (user.role === 'ADMIN') where.outletId = user.outletId;
    if (user.role === 'CASHIER') where.employeeId = user.userId;
    
    if (filters.startDate) where.createdAt = { gte: new Date(filters.startDate) };
    if (filters.endDate) where.createdAt = { ...where.createdAt, lte: new Date(filters.endDate) };
    
    return where;
  }
}
