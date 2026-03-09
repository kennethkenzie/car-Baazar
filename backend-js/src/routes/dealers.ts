import { Router } from 'express';
import {
  createDealer,
  deleteDealer,
  getDealer,
  getMyDealer,
  listDealers,
  updateMyDealer,
  updateDealer,
} from '../controllers/DealerController';
import { protect } from '../middlewares/auth';
import { dealerCreateValidator, dealerValidator } from '../middlewares/dealerValidator';
import { permit } from '../middlewares/role';
import { upload } from '../middlewares/upload';

const router = Router();

router.get('/', listDealers);
router.get('/me', protect, permit(['ADMIN']), getMyDealer);
router.post('/me', protect, permit(['ADMIN']), upload.single('logo'), dealerCreateValidator, createDealer);
router.put('/me', protect, permit(['ADMIN']), upload.single('logo'), dealerValidator, updateMyDealer);
router.get('/:slug', getDealer);

router.use(protect);
router.use(permit(['ADMIN']));

router.post('/', upload.single('logo'), dealerCreateValidator, createDealer);
router.put('/:slug', upload.single('logo'), dealerValidator, updateDealer);
router.delete('/:slug', deleteDealer);

export default router;
