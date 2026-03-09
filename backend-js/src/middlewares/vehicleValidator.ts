import { body } from 'express-validator';
import { validate } from './auth';

export const vehicleValidator = [
  body('type').isIn(['CAR', 'VAN']),
  body('make').isString().isLength({ min: 1 }),
  body('model').isString().isLength({ min: 1 }),
  body('year').toInt().isInt({ min: 1900, max: new Date().getFullYear() + 1 }),
  body('price').toInt().isInt({ min: 0 }),
  body('mileage').toInt().isInt({ min: 0 }),
  body('fuel').isIn(['PETROL', 'DIESEL', 'HYBRID', 'ELECTRIC']),
  body('transmission').isIn(['MANUAL', 'AUTOMATIC']),
  body('locationPostcode').isString().isLength({ min: 2 }),
  validate,
];
