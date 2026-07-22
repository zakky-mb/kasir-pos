import { Request, Response } from 'express';
import { CategoryService } from '../services/categoryService';

export class CategoryController {
  private service = new CategoryService();

  getAll = async (req: Request, res: Response) => {
    const { page, limit } = req.query;
    res.json(await this.service.getAll(Number(page) || 1, Number(limit) || 10));
  };

  create = async (req: Request, res: Response) => {
    res.status(201).json(await this.service.create(req.body));
  };
}
