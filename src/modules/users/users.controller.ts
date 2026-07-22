import { Request, Response, NextFunction } from 'express';
import { UserService } from './users.service';
import { sendResponse } from '../../utils/responseHelper';

export class UserController {
  private service = new UserService();

  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getAllUsers();
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.createUser(req.body);
      sendResponse(res, 201, true, 'Created', data);
    } catch (e) { next(e); }
  };
  
  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.updateUser(req.params.id as string, req.body);
      sendResponse(res, 200, true, 'Updated', data);
    } catch (e) { next(e); }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteUser(req.params.id as string);
      sendResponse(res, 200, true, 'Deleted');
    } catch (e) { next(e); }
  };
}
