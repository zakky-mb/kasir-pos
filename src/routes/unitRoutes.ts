import { Router } from 'express';
import { UnitController } from '../controllers/UnitController';
import { validateRequest } from '../middleware/validate';
import { UnitSchema } from '../schemas/unitSchema';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new UnitController();

router.get('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getAll);
router.post('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(UnitSchema), controller.create);

export default router;
