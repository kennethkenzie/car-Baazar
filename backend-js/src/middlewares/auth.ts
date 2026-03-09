import { NextFunction, Request, Response } from 'express';
import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { supabase } from '../lib/supabase';

type JwtPayload = { sub: string | number };

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token' });
  }

  const token = auth.slice(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret') as unknown as JwtPayload;
    const { data: user, error } = await supabase
      .from('User')
      .select('*')
      .eq('id', Number(payload.sub))
      .maybeSingle();
    if (error) throw error;
    if (!user) return res.status(401).json({ message: 'Invalid token' });
    (req as any).user = user;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  return next();
};

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  const status = err.status || 500;
  const message = err.message || 'Server error';
  return res.status(status).json({ message });
};
