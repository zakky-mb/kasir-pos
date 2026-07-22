import { Request, Response } from 'express';

export const getSummary = async (req: Request, res: Response) => {
  res.json({
    todaySales: 15000000,
    todayTransactions: 45,
    monthlyRevenue: 450000000,
    monthlyProfit: 120000000,
    totalProducts: 500,
    totalCustomers: 1200,
    totalEmployees: 25,
    lowStockProducts: 12
  });
};

export const getSalesChart = async (req: Request, res: Response) => {
  res.json({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [1200000, 1900000, 3000000, 5000000, 2000000, 3000000, 4000000]
  });
};

export const getTopProducts = async (req: Request, res: Response) => {
  res.json([
    { id: '1', name: 'Product A', sold: 150 },
    { id: '2', name: 'Product B', sold: 120 },
  ]);
};

export const getRecentTransactions = async (req: Request, res: Response) => {
  res.json([
    { id: '1', invoice: 'INV001', customer: 'Budi', cashier: 'Andi', payment: 'Cash', total: 50000, status: 'Completed', date: '2026-07-22' },
    { id: '2', invoice: 'INV002', customer: 'Siti', cashier: 'Andi', payment: 'QRIS', total: 75000, status: 'Completed', date: '2026-07-22' },
  ]);
};

export const getLowStock = async (req: Request, res: Response) => {
  res.json([
    { id: '1', name: 'Product C', stock: 2 },
  ]);
};
