import { body } from 'express-validator';
import { validate } from './auth';

export const articleValidator = [
  body('title').isString().isLength({ min: 2 }),
  body('content').isString().isLength({ min: 10 }),
  body('categorySlug').optional().isString().isLength({ min: 2 }),
  validate,
];
