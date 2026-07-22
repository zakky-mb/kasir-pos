import { Router } from 'express';
import { InventoryController } from '../controllers/inventoryController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new InventoryController();

router.post(
  '/adjust',
  authMiddleware(['ADMIN', 'SUPER_ADMIN']),
  controller.adjustStock
);

export default router;
