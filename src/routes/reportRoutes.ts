import { Router } from 'express';
import { getSales, getTransactions } from '../controllers/reportController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.use(authMiddleware(['ADMIN', 'SUPER_ADMIN', 'CASHIER']));

router.get('/sales', getSales);
router.get('/transactions', getTransactions);

export default router;
