import { prisma } from '../../lib/prisma';

export class NotificationRepository {
  async getUserNotifications(userId: string) { return prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }); }
  async markAsRead(id: string) { return prisma.notification.update({ where: { id }, data: { isRead: true } }); }
}
