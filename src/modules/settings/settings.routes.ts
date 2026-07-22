import { Router } from 'express';
import { SettingsController } from './settings.controller';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new SettingsController();

router.get('/', authorize('VIEW_SETTINGS'), controller.getSettings);
router.put('/', authorize('UPDATE_SETTINGS'), controller.updateSetting);
router.get('/printers', authorize('VIEW_SETTINGS'), controller.getPrinters);

export default router;
