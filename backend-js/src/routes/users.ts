import { Router } from 'express';
import { listUsers, createUser, deleteUser } from '../controllers/UserController';
import { protect } from '../middlewares/auth';
import { permit } from '../middlewares/role';

const router = Router();

router.use(protect);
router.use(permit(['ADMIN']));

router.get('/', listUsers);
router.post('/', createUser);
router.delete('/:id', deleteUser);

export default router;
