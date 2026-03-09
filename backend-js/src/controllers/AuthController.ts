import bcrypt from 'bcryptjs';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { supabase } from '../lib/supabase';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const identifier = String(email).trim();

  const { data: userByEmail, error: emailError } = await supabase
    .from('User')
    .select('*')
    .eq('email', identifier)
    .maybeSingle();
  if (emailError) throw emailError;

  const { data: userByUsername, error: usernameError } = userByEmail
    ? { data: null, error: null }
    : await supabase
        .from('User')
        .select('*')
        .eq('name', identifier)
        .maybeSingle();
  if (usernameError) throw usernameError;

  const user = userByEmail ?? userByUsername;

  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { sub: user.id, role: user.role, dealerId: user.dealerId ?? null },
    process.env.JWT_SECRET || 'dev-secret',
    { expiresIn: '7d' }
  );

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      dealerId: user.dealerId,
    },
  });
};

export const logout = async (_req: Request, res: Response) => {
  return res.json({ message: 'Logged out' });
};
