import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import slugify from 'slugify';
import { uploadImage, deleteImageByUrl } from '../services/cloudinary';
import { supabase } from '../lib/supabase';

type AuthedRequest = Request & {
  user?: { id: number; dealerId?: number | null; role?: string };
};

const buildDealerPayload = (data: Record<string, unknown>, logoUrl?: string) => {
  const payload: Record<string, unknown> = {
    name: data.name,
    phone: data.phone,
    email: data.email,
    address: data.address,
    postcode: data.postcode,
  };

  if (data.description) payload.description = data.description;
  if (data.status) payload.status = data.status;
  if (logoUrl) payload.logoUrl = logoUrl;

  return payload;
};

export const listDealers = async (_req: Request, res: Response) => {
  const { data: dealers, error } = await supabase
    .from('Dealer')
    .select('id, name, slug, email, phone, address, postcode, description, logoUrl, status, createdAt')
    .order('createdAt', { ascending: false });
  if (error) throw error;
  return res.json(dealers);
};

export const getDealer = async (req: Request, res: Response) => {
  const { data: dealer, error } = await supabase
    .from('Dealer')
    .select('id, name, slug, email, phone, address, postcode, description, logoUrl, status, createdAt')
    .eq('slug', req.params.slug)
    .maybeSingle();
  if (error) throw error;

  if (!dealer) return res.status(404).json({ message: 'Not found' });
  const { data: vehicles, error: vehiclesError } = await supabase
    .from('Vehicle')
    .select('*')
    .eq('dealerId', dealer.id)
    .eq('status', 'PUBLISHED')
    .order('createdAt', { ascending: false });
  if (vehiclesError) throw vehiclesError;

  return res.json({ ...dealer, vehicles: vehicles ?? [] });
};

export const getMyDealer = async (req: AuthedRequest, res: Response) => {
  if (!req.user?.dealerId) {
    return res.status(404).json({ message: 'Dealer profile not found' });
  }

  const { data: dealer, error } = await supabase
    .from('Dealer')
    .select('*')
    .eq('id', req.user.dealerId)
    .maybeSingle();
  if (error) throw error;
  if (!dealer) return res.status(404).json({ message: 'Dealer profile not found' });

  return res.json(dealer);
};

export const createDealer = async (req: AuthedRequest, res: Response) => {
  const data = req.body;
  if (req.user?.dealerId) {
    return res.status(409).json({ message: 'Dealer profile already linked to this account' });
  }
  const username = String(data.username ?? '').trim();
  const password = String(data.password ?? '');
  let logoUrl = data.logoUrl;

  if ((req as any).file) {
    logoUrl = await uploadImage((req as any).file, 'marketplace/dealers');
  }

  const { data: existingByEmail, error: existingByEmailError } = await supabase
    .from('User')
    .select('id')
    .eq('email', String(data.email))
    .maybeSingle();
  if (existingByEmailError) throw existingByEmailError;
  if (existingByEmail) {
    return res.status(409).json({ message: 'A user with that email already exists' });
  }

  const { data: existingByUsername, error: existingByUsernameError } = await supabase
    .from('User')
    .select('id')
    .eq('name', username)
    .maybeSingle();
  if (existingByUsernameError) throw existingByUsernameError;
  if (existingByUsername) {
    return res.status(409).json({ message: 'That username is already taken' });
  }

  const { data: dealer, error } = await supabase
    .from('Dealer')
    .insert({
      name: String(data.name),
      phone: String(data.phone),
      email: String(data.email),
      address: String(data.address),
      postcode: String(data.postcode),
      description: data.description ? String(data.description) : null,
      logoUrl: logoUrl || null,
      slug: slugify(String(data.name), { lower: true, strict: true }),
      status: 'ACTIVE',
    })
    .select('*')
    .single();
  if (error) throw error;

  const hashedPassword = await bcrypt.hash(password, 10);
  const { error: dealerUserError } = await supabase
    .from('User')
    .insert({
      name: username,
      email: String(data.email),
      password: hashedPassword,
      role: 'DEALER_OWNER',
      dealerId: dealer.id,
    });
  if (dealerUserError) throw dealerUserError;

  if (req.user?.id) {
    const { error: userError } = await supabase
      .from('User')
      .update({ dealerId: dealer.id })
      .eq('id', req.user.id);
    if (userError) throw userError;
  }

  return res.status(201).json({
    dealer,
    user: req.user?.id ? { id: req.user.id, dealerId: dealer.id } : null,
    dealerLogin: {
      username,
      email: String(data.email),
    },
  });
};

export const updateMyDealer = async (req: AuthedRequest, res: Response) => {
  if (!req.user?.dealerId) {
    return res.status(404).json({ message: 'Dealer profile not found' });
  }

  const { data: current, error: currentError } = await supabase
    .from('Dealer')
    .select('*')
    .eq('id', req.user.dealerId)
    .maybeSingle();
  if (currentError) throw currentError;
  if (!current) return res.status(404).json({ message: 'Dealer profile not found' });

  let logoUrl: string | undefined;
  if ((req as any).file) {
    if (current.logoUrl) {
      await deleteImageByUrl(current.logoUrl);
    }
    logoUrl = await uploadImage((req as any).file, 'marketplace/dealers');
  }

  const data = buildDealerPayload(req.body as Record<string, unknown>, logoUrl);
  if (data.name) data.slug = slugify(String(data.name), { lower: true, strict: true });

  const { data: dealer, error } = await supabase
    .from('Dealer')
    .update(data)
    .eq('id', current.id)
    .select('*')
    .single();
  if (error) throw error;

  return res.json(dealer);
};

export const updateDealer = async (req: Request, res: Response) => {
  const { data: current, error: currentError } = await supabase
    .from('Dealer')
    .select('*')
    .eq('slug', req.params.slug)
    .maybeSingle();
  if (currentError) throw currentError;
  if (!current) return res.status(404).json({ message: 'Not found' });

  let logoUrl: string | undefined;
  if ((req as any).file) {
    if (current.logoUrl) {
      await deleteImageByUrl(current.logoUrl);
    }
    logoUrl = await uploadImage((req as any).file, 'marketplace/dealers');
  }

  const data = buildDealerPayload(req.body as Record<string, unknown>, logoUrl);
  if (data.name) data.slug = slugify(String(data.name), { lower: true, strict: true });

  const { data: updated, error } = await supabase
    .from('Dealer')
    .update(data)
    .eq('id', current.id)
    .select('*')
    .single();
  if (error) throw error;
  return res.json(updated);
};

export const deleteDealer = async (req: Request, res: Response) => {
  const { data: current, error: currentError } = await supabase
    .from('Dealer')
    .select('*')
    .eq('slug', req.params.slug)
    .maybeSingle();
  if (currentError) throw currentError;
  if (!current) return res.status(404).json({ message: 'Not found' });

  if (current.logoUrl) {
    await deleteImageByUrl(current.logoUrl);
  }

  const { error } = await supabase.from('Dealer').delete().eq('id', current.id);
  if (error) throw error;
  return res.json({ message: 'Deleted' });
};
