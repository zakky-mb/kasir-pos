import { Router } from 'express';
import { AuditController } from './audit.controller';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new AuditController();

router.get('/', authorize('VIEW_AUDIT_LOGS'), controller.getLogs);

export default router;
