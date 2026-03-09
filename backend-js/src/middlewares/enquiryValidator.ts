import { body } from 'express-validator';
import { validate } from './auth';

export const enquiryValidator = [
  body('vehicleId').isInt({ min: 1 }),
  body('name').isString().isLength({ min: 2 }),
  body('email').isEmail(),
  body('message').isString().isLength({ min: 5 }),
  validate,
];
