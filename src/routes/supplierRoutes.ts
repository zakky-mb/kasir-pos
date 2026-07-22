import { Router } from 'express';
import { SupplierController } from '../controllers/SupplierController';
import { validateRequest } from '../middleware/validate';
import { SupplierSchema } from '../schemas/supplierSchema';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new SupplierController();

router.get('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getAll);
router.post('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(SupplierSchema), controller.create);

export default router;
