import { Router } from 'express';
import { OutletController } from '../controllers/outletController';
import { validateRequest } from '../middleware/validate';
import { OutletSchema } from '../schemas/outletSchema';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new OutletController();

router.get('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getAll);
router.post('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(OutletSchema), controller.create);

export default router;
