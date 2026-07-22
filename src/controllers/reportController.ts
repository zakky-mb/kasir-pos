import { Request, Response } from 'express';
import { ReportService } from '../services/reportService';

const reportService = new ReportService();

export const getSales = async (req: Request, res: Response) => {
    try {
        const result = await reportService.getSales((req as any).user, req.query);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching sales report', error });
    }
};

export const getTransactions = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const result = await reportService.getTransactions((req as any).user, req.query, page, limit);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching transactions report', error });
    }
};
