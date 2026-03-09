import { Router } from 'express';
import { createLead } from '../controllers/SellMyCarController';
import { leadValidator } from '../middlewares/leadValidator';

const router = Router();

router.post('/', leadValidator, createLead);

export default router;
