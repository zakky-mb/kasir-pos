import { Request, Response, NextFunction } from 'express';
import { BackupService } from './backups.service';
import { sendResponse } from '../../utils/responseHelper';

export class BackupController {
  private service = new BackupService();
  getHistory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getHistory();
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };
  triggerBackup = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user.id;
      const data = await this.service.triggerBackup(userId);
      sendResponse(res, 201, true, 'Backup Created', data);
    } catch (e) { next(e); }
  };
}
