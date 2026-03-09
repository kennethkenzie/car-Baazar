import { body } from 'express-validator';
import { validate } from './auth';

export const leadValidator = [
  body('name').isString().isLength({ min: 2 }),
  body('email').isEmail(),
  body('regPlate').isString().isLength({ min: 2 }),
  body('mileage').isInt({ min: 0 }),
  body('condition').isString().isLength({ min: 2 }),
  validate,
];
