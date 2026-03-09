import { Router } from 'express';
import { getSummary } from '../controllers/DashboardController';
import { protect } from '../middlewares/auth';

const router = Router();

router.get('/summary', protect, getSummary);

export default router;
