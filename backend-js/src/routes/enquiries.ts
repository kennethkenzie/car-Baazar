import { Router } from 'express';
import {
  createEnquiry,
  listDealerEnquiries,
  updateEnquiry,
} from '../controllers/EnquiryController';
import { protect } from '../middlewares/auth';
import { enquiryValidator } from '../middlewares/enquiryValidator';
import { permit } from '../middlewares/role';

const router = Router();

router.post('/', enquiryValidator, createEnquiry);

router.use(protect);
router.use(permit(['ADMIN', 'DEALER_OWNER', 'DEALER_MANAGER', 'DEALER_SALES']));

router.get('/', listDealerEnquiries);
router.put('/:id', updateEnquiry);

export default router;
