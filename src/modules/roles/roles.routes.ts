import { Router } from 'express';
import { RoleController } from './roles.controller';
import { validate } from '../../middleware/validate';
import { RoleDTO } from './roles.validation';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new RoleController();

router.get('/', authorize('VIEW_ROLES'), controller.getAll);
router.post('/', authorize('MANAGE_ROLES'), validate(RoleDTO), controller.create);

export default router;
