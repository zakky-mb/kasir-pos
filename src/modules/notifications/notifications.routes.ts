import { Router } from 'express';
import { NotificationController } from './notifications.controller';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new NotificationController();

router.get('/my', authorize('VIEW_NOTIFICATIONS'), controller.getMyNotifications);
router.put('/:id/read', authorize('UPDATE_NOTIFICATIONS'), controller.markAsRead);

export default router;
