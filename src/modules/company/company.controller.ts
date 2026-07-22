import { Request, Response, NextFunction } from 'express';
import { CompanyService } from './company.service';
import { sendResponse } from '../../utils/responseHelper';

export class CompanyController {
  private service = new CompanyService();
  getCompany = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getCompany();
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };
  updateCompany = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.updateCompany(req.params.id as string, req.body);
      sendResponse(res, 200, true, 'Updated', data);
    } catch (e) { next(e); }
  };
}
