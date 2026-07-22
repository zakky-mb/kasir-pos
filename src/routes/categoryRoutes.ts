import { Router } from 'express';
import { CategoryController } from '../controllers/categoryController';
import { validateRequest } from '../middleware/validate';
import { CategorySchema } from '../schemas/categorySchema';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new CategoryController();

router.get('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getAll);
router.post('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(CategorySchema), controller.create);

export default router;
