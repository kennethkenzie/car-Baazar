import { body } from 'express-validator';
import { validate } from './auth';

export const dealerValidator = [
  body('name').isString().isLength({ min: 2 }),
  body('phone').isString().isLength({ min: 5 }),
  body('email').isEmail(),
  body('address').isString().isLength({ min: 5 }),
  body('postcode').isString().isLength({ min: 2 }),
  validate,
];

export const dealerCreateValidator = [
  body('name').isString().isLength({ min: 2 }),
  body('phone').isString().isLength({ min: 5 }),
  body('email').isEmail(),
  body('address').isString().isLength({ min: 5 }),
  body('postcode').isString().isLength({ min: 2 }),
  body('username').isString().isLength({ min: 3 }),
  body('password').isString().isLength({ min: 8 }),
  validate,
];
