import { Router } from 'express';
import { EmployeeController } from '../controllers/employeeController';
import { validateRequest } from '../middleware/validate';
import { EmployeeSchema } from '../schemas/employeeSchema';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const controller = new EmployeeController();

router.get('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), controller.getAll);
router.post('/', authMiddleware(['ADMIN', 'SUPER_ADMIN']), validateRequest(EmployeeSchema), controller.create);

export default router;
