import { Request, Response } from 'express';
import { CustomerService } from '../services/customerService';

export class CustomerController {
  private service = new CustomerService();

  getAll = async (req: Request, res: Response) => {
    const { page, limit } = req.query;
    res.json(await this.service.getAll(Number(page) || 1, Number(limit) || 10));
  };

  getById = async (req: Request, res: Response) => {
    res.json(await this.service.getById(req.params.id as string));
  };

  create = async (req: Request, res: Response) => {
    res.status(201).json(await this.service.create(req.body));
  };

  update = async (req: Request, res: Response) => {
    res.json(await this.service.update(req.params.id as string, req.body));
  };

  delete = async (req: Request, res: Response) => {
    res.json(await this.service.delete(req.params.id as string));
  };
}
