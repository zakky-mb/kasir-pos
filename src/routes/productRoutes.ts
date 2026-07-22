import { Router } from 'express';
import { ProductController } from '../controllers/productController';
import { validateRequest } from '../middleware/validate';
import { ProductSchema } from '../schemas/productSchema';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new ProductController();

router.get('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getAll);
router.post('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(ProductSchema), controller.create);

export default router;
