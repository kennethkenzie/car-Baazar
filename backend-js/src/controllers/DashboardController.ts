import { Request, Response } from 'express';
import { supabase } from '../lib/supabase';

export const getSummary = async (req: any, res: Response) => {
    const { dealerId, role } = req.user;

    // 1. Get Vehicle Counts
    let vehicleQuery = supabase.from('Vehicle').select('status', { count: 'exact' });

    if (role !== 'ADMIN') {
        vehicleQuery = vehicleQuery.eq('dealerId', dealerId);
    }

    const { data: vehicles, error: vehicleError } = await vehicleQuery;
    if (vehicleError) throw vehicleError;

    const activeListings = (vehicles ?? []).filter(v => v.status === 'PUBLISHED').length;
    const draftListings = (vehicles ?? []).filter(v => v.status === 'DRAFT').length;

    // 2. Get Enquiry Counts (Recent)
    let enquiryQuery = supabase.from('Enquiry').select('id', { count: 'exact' });
    if (role !== 'ADMIN') {
        enquiryQuery = enquiryQuery.eq('dealerId', dealerId);
    }

    const { count: enquiryCount, error: enquiryError } = await enquiryQuery;
    if (enquiryError) throw enquiryError;

    // 3. Get Recent Enquiries with Vehicle info
    let recentEnquiriesQuery = supabase
        .from('Enquiry')
        .select('*, vehicle:Vehicle(*)')
        .order('createdAt', { ascending: false })
        .limit(5);

    if (role !== 'ADMIN') {
        recentEnquiriesQuery = recentEnquiriesQuery.eq('dealerId', dealerId);
    }

    const { data: recentEnquiries, error: recentError } = await recentEnquiriesQuery;
    if (recentError) throw recentError;

    return res.json({
        activeListings,
        draftListings,
        enquiriesThisWeek: enquiryCount ?? 0,
        avgDaysToSell: 24, // Placeholder for now
        recentEnquiries: recentEnquiries ?? []
    });
};
