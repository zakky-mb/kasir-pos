import { Request, Response, NextFunction } from 'express';
import { AuditService } from './audit.service';
import { sendResponse } from '../../utils/responseHelper';

export class AuditController {
  private service = new AuditService();
  getLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getLogs();
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };
}
