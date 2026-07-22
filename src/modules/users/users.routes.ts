import { Router } from 'express';
import { UserController } from './users.controller';
import { validate } from '../../middleware/validate';
import { UserDTO } from './users.validation';
import { authorize } from '../../middleware/authMiddleware';

const router = Router();
const controller = new UserController();

router.get('/', authorize('VIEW_USERS'), controller.getAll);
router.post('/', authorize('CREATE_USER'), validate(UserDTO), controller.create);
router.put('/:id', authorize('UPDATE_USER'), validate(UserDTO), controller.update);
router.delete('/:id', authorize('DELETE_USER'), controller.delete);

export default router;
