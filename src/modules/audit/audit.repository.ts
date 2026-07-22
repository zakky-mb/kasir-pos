import { prisma } from '../../lib/prisma';
import { AuditLog } from '../../../generated/prisma/client';

export class AuditRepository {
  async findAll() { return prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' } }); }
}
