import { Router } from 'express';
import { checkDatabaseHealth } from '../lib/dbHealth';
import articleRoutes from './articles';
import authRoutes from './auth';
import dealerRoutes from './dealers';
import enquiryRoutes from './enquiries';
import sellMyCarRoutes from './sellMyCar';
import vehicleRoutes from './vehicles';
import userRoutes from './users';
import dashboardRoutes from './dashboard';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/vehicles', vehicleRoutes);
router.use('/dealers', dealerRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/sell-my-car', sellMyCarRoutes);
router.use('/articles', articleRoutes);
router.use('/dashboard', dashboardRoutes);

router.get('/health', async (_req, res) => {
  const db = await checkDatabaseHealth();
  res.status(db.ok ? 200 : 503).json({
    status: db.ok ? 'ok' : 'degraded',
    database: db.ok ? 'connected' : 'disconnected',
    details: db.details,
  });
});

export default router;
