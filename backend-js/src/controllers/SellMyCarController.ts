import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';

export const createLead = async (req: Request, res: Response) => {
  const { name, email, phone, regPlate, mileage, condition, notes } = req.body;

  const { data: lead, error } = await supabase
    .from('LeadSellCar')
    .insert({
      name,
      email,
      phone,
      regPlate,
      mileage: Number(mileage),
      condition,
      notes,
    })
    .select('*')
    .single();
  if (error) throw error;

  return res.status(201).json({ message: 'Lead captured', data: lead });
};
