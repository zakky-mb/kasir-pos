import { Router } from 'express';
import { adminLogin, adminLoginSchema, cashierLogin, cashierLoginSchema } from '../controllers/authController';
import { validateRequest } from '../middleware/validate';

const router = Router();

router.post('/admin/login', validateRequest(adminLoginSchema), adminLogin);
router.post('/cashier/login', validateRequest(cashierLoginSchema), cashierLogin);

export default router;
