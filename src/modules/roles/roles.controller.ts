import { Request, Response, NextFunction } from 'express';
import { RoleService } from './roles.service';
import { sendResponse } from '../../utils/responseHelper';

/**
 * @swagger
 * /roles:
 *   get:
 *     summary: Retrieve a list of roles
 */
export class RoleController {
  private service = new RoleService();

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
