import { Router } from 'express';
import {
  archiveVehicle,
  createVehicle,
  deleteVehicle,
  getVehicle,
  listInventoryVehicles,
  listVehicles,
  publishVehicle,
  updateVehicle,
} from '../controllers/VehicleController';
import { protect } from '../middlewares/auth';
import { permit } from '../middlewares/role';
import { vehicleValidator } from '../middlewares/vehicleValidator';

import { upload } from '../middlewares/upload';

const router = Router();

router.get('/', listVehicles);
router.get('/mine', protect, listInventoryVehicles);
router.get('/:id', getVehicle);

router.use(protect);
router.use(permit(['ADMIN']));

router.post('/', upload.array('images', 10), vehicleValidator, createVehicle);
router.put('/:id', vehicleValidator, updateVehicle);
router.delete('/:id', deleteVehicle);
router.post('/:id/publish', publishVehicle);
router.post('/:id/archive', archiveVehicle);

export default router;
