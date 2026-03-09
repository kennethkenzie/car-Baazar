import { Router } from 'express';
import { body } from 'express-validator';
import { login, logout } from '../controllers/AuthController';
import { protect, validate } from '../middlewares/auth';

const router = Router();

router.post(
  '/login',
  [body('email').isEmail(), body('password').isString().isLength({ min: 6 })],
  validate,
  login
);
router.post('/logout', protect, logout);

export default router;
