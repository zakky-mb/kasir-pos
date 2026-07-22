import { Router } from 'express';
import { CustomerController } from '../controllers/customerController';
import { validateRequest } from '../middleware/validate';
import { CustomerSchema } from '../schemas/customerSchema';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new CustomerController();

router.get('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getAll);
router.get('/:id', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getById);
router.post('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(CustomerSchema), controller.create);
router.put('/:id', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(CustomerSchema), controller.update);
router.delete('/:id', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.delete);

export default router;
