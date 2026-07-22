import { Request, Response, NextFunction } from 'express';
import { NotificationService } from './notifications.service';
import { sendResponse } from '../../utils/responseHelper';

export class NotificationController {
  private service = new NotificationService();
  getMyNotifications = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user.id;
      const data = await this.service.getUserNotifications(userId);
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };
  markAsRead = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.markAsRead(req.params.id as string);
      sendResponse(res, 200, true, 'Updated', data);
    } catch (e) { next(e); }
  };
}
