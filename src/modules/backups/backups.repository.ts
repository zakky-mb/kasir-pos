import { prisma } from '../../lib/prisma';
import { BackupHistory } from '../../../generated/prisma/client';

export class BackupRepository {
  async getHistory() { return prisma.backupHistory.findMany({ orderBy: { createdAt: 'desc' } }); }
  async createRecord(data: any) { return prisma.backupHistory.create({ data }); }
}
