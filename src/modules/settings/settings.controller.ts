import { Request, Response, NextFunction } from 'express';
import { SettingsService } from './settings.service';
import { sendResponse } from '../../utils/responseHelper';

export class SettingsController {
  private service = new SettingsService();

  getSettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getAllSettings();
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };

  updateSetting = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { key, value } = req.body;
      const data = await this.service.updateSetting(key, value);
      sendResponse(res, 200, true, 'Updated', data);
    } catch (e) { next(e); }
  };

  getPrinters = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getPrinters();
      sendResponse(res, 200, true, 'Success', data);
    } catch (e) { next(e); }
  };
}
