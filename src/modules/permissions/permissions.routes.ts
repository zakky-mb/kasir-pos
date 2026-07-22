import { Router } from 'express';
import { PermissionController } from './permissions.controller';
import { validate } from '../../middleware/validate';
import { PermissionDTO } from './permissions.validation';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new PermissionController();

router.get('/', authorize('VIEW_PERMISSIONS'), controller.getAll);
router.post('/', authorize('MANAGE_PERMISSIONS'), validate(PermissionDTO), controller.create);

export default router;
