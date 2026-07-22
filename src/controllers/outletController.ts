import { Request, Response } from 'express';
import { OutletService } from '../services/outletService';

export class OutletController {
  private service = new OutletService();

  getAll = async (req: Request, res: Response) => {
    const { page, limit } = req.query;
    res.json(await this.service.getAll(Number(page) || 1, Number(limit) || 10));
  };

  create = async (req: Request, res: Response) => {
    res.status(201).json(await this.service.create(req.body));
  };
}
