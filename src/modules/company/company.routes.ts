import { Router } from 'express';
import { CompanyController } from './company.controller';
import { validate } from '../../middleware/validate';
import { CompanyDTO } from './company.validation';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new CompanyController();

router.get('/', controller.getCompany);
router.put('/:id', authorize('UPDATE_COMPANY'), validate(CompanyDTO), controller.updateCompany);

export default router;
