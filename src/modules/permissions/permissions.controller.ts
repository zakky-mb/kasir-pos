import { Request, Response, NextFunction } from 'express';
import { PermissionService } from './permissions.service';
import { sendResponse } from '../../utils/responseHelper';

/**
 * @swagger
 * /permissions:
 *   get:
 *     summary: Retrieve a list of permissions
 */
export class PermissionController {
  private service = new PermissionService();

  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getAll();
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.create(req.body);
      sendResponse(res, 201, true, 'Created', data);
    } catch (e) { next(e); }
  };
}
