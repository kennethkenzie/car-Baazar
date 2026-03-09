import bcrypt from 'bcryptjs';
import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';

type AuthedRequest = Request & {
    user?: { id: number; role?: string };
};

export const listUsers = async (req: AuthedRequest, res: Response) => {
    const { data: users, error } = await supabase
        .from('User')
        .select('id, name, email, role, dealerId, createdAt')
        .order('createdAt', { ascending: false });

    if (error) throw error;
    return res.json(users);
};

export const createUser = async (req: AuthedRequest, res: Response) => {
    const { name, email, password, role, dealerId } = req.body;

    // Check if user already exists
    const { data: existing } = await supabase
        .from('User')
        .select('id')
        .or(`email.eq.${email},name.eq.${name}`)
        .maybeSingle();

    if (existing) {
        return res.status(409).json({ message: 'User with this email or username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data: user, error } = await supabase
        .from('User')
        .insert({
            name,
            email,
            password: hashedPassword,
            role: role || 'DEALER_VIEWER',
            dealerId: dealerId || null,
        })
        .select('id, name, email, role, dealerId, createdAt')
        .single();

    if (error) throw error;
    return res.status(201).json(user);
};

export const deleteUser = async (req: AuthedRequest, res: Response) => {
    const { id } = req.params;

    // Prevent admin from deleting themselves (basic safety)
    if (req.user?.id === Number(id)) {
        return res.status(400).json({ message: 'You cannot delete your own account' });
    }

    const { error } = await supabase
        .from('User')
        .delete()
        .eq('id', id);

    if (error) throw error;
    return res.json({ message: 'User deleted successfully' });
};
