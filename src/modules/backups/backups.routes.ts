import { Router } from 'express';
import { BackupController } from './backups.controller';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new BackupController();

router.get('/', authorize('VIEW_BACKUP'), controller.getHistory);
router.post('/trigger', authorize('MANAGE_BACKUP'), controller.triggerBackup);

export default router;
