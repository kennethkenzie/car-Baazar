import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { supabase } from '../lib/supabase';

type AuthedRequest = Request & { user?: { dealerId?: number | null; role?: string } };

export const createEnquiry = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { vehicleId, name, email, phone, message } = req.body;
  const { data: vehicle, error: vehicleError } = await supabase
    .from('Vehicle')
    .select('*')
    .eq('id', Number(vehicleId))
    .maybeSingle();
  if (vehicleError) throw vehicleError;

  if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

  const { error } = await supabase.from('Enquiry').insert({
    vehicleId: vehicle.id,
    dealerId: vehicle.dealerId,
    name,
    email,
    phone,
    message,
    status: 'NEW',
  });
  if (error) throw error;

  return res.status(201).json({ message: 'Enquiry sent' });
};

export const listDealerEnquiries = async (req: AuthedRequest, res: Response) => {
  let query = supabase.from('Enquiry').select('*').order('createdAt', { ascending: false });
  if (req.user?.role !== 'ADMIN') {
    query = query.eq('dealerId', req.user?.dealerId ?? -1);
  }
  const { data: enquiries, error } = await query;
  if (error) throw error;

  const vehicleIds = Array.from(new Set((enquiries ?? []).map((e) => e.vehicleId).filter(Boolean)));
  const { data: vehicles, error: vehiclesError } = vehicleIds.length
    ? await supabase.from('Vehicle').select('*').in('id', vehicleIds as number[])
    : { data: [], error: null as any };
  if (vehiclesError) throw vehiclesError;
  const vehicleById = new Map((vehicles ?? []).map((v: any) => [v.id, v]));

  return res.json((enquiries ?? []).map((e) => ({ ...e, vehicle: e.vehicleId ? vehicleById.get(e.vehicleId) ?? null : null })));
};

export const updateEnquiry = async (req: AuthedRequest, res: Response) => {
  const id = Number(req.params.id);
  const { status, notes } = req.body;

  const { data: enquiry, error: enquiryError } = await supabase
    .from('Enquiry')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (enquiryError) throw enquiryError;
  if (!enquiry) return res.status(404).json({ message: 'Not found' });

  if (req.user?.role !== 'ADMIN' && enquiry.dealerId !== req.user?.dealerId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const payload: Record<string, unknown> = { status };
  if (notes) payload.notes = notes;
  const { data: updated, error } = await supabase.from('Enquiry').update(payload).eq('id', id).select('*').single();
  if (error) throw error;

  return res.json(updated);
};
