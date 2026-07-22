import { NotificationRepository } from './notifications.repository';

export class NotificationService {
  private repo = new NotificationRepository();
  async getUserNotifications(userId: string) { return this.repo.getUserNotifications(userId); }
  async markAsRead(id: string) { return this.repo.markAsRead(id); }
}
