import { Request, Response } from 'express';
import { PosService } from '../services/posService';

export class PosController {
  private service = new PosService();

  payment = async (req: Request, res: Response) => {
    res.status(201).json(await this.service.processPayment(req.body));
  };

  complete = async (req: Request, res: Response) => {
    res.status(201).json(await this.service.completeTransaction(req.body));
  };

  searchProducts = async (req: Request, res: Response) => {
    res.json(await this.service.searchProducts(req.query.q as string || ''));
  };

  searchCustomers = async (req: Request, res: Response) => {
    res.json(await this.service.searchCustomers(req.query.q as string || ''));
  };

  getRecentTransactions = async (req: Request, res: Response) => {
    res.json(await this.service.getRecentTransactions());
  };
}
