import { Router } from 'express';
import { PosController } from '../controllers/posController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new PosController();

router.post('/payment', authMiddleware(['ADMIN', 'CASHIER']), controller.payment);
router.post('/complete', authMiddleware(['ADMIN', 'CASHIER']), controller.complete);
router.get('/products/search', authMiddleware(['ADMIN', 'CASHIER']), controller.searchProducts);
router.get('/customers/search', authMiddleware(['ADMIN', 'CASHIER']), controller.searchCustomers);
router.get('/transactions/recent', authMiddleware(['ADMIN', 'CASHIER']), controller.getRecentTransactions);

export default router;
