import { Router } from 'express';
import { 
  getSummary, 
  getSalesChart, 
  getTopProducts, 
  getRecentTransactions, 
  getLowStock 
} from '../controllers/dashboardController';

const router = Router();

router.get('/summary', getSummary);
router.get('/sales-chart', getSalesChart);
router.get('/top-products', getTopProducts);
router.get('/recent-transactions', getRecentTransactions);
router.get('/low-stock', getLowStock);

export default router;
