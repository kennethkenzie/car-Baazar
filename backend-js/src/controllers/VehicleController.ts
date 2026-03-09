import { Request, Response } from 'express';
import { deleteImageByUrl, uploadImage } from '../services/cloudinary';
import { supabase } from '../lib/supabase';
import { paginate } from '../utils/pagination';

type AuthedRequest = Request & {
  user?: { dealerId?: number | null; role?: string };
};

const buildVehiclePayload = (body: Record<string, unknown>) => {
  const payload: Record<string, unknown> = {
    type: body.type,
    make: body.make,
    model: body.model,
    year: body.year ? Number(body.year) : body.year,
    price: body.price ? Number(body.price) : body.price,
    mileage: body.mileage ? Number(body.mileage) : body.mileage,
    fuel: body.fuel,
    transmission: body.transmission,
    locationPostcode: body.locationPostcode,
  };

  if (body.trim) payload.trim = body.trim;
  if (body.bodyType) payload.bodyType = body.bodyType;
  if (body.color || body.colour) payload.color = body.color ?? body.colour;
  if (body.condition) payload.condition = body.condition;
  if (body.city) payload.city = body.city;
  if (body.doors) payload.doors = Number(body.doors);
  if (body.seats) payload.seats = Number(body.seats);
  if (body.engineSize) payload.engineSize = Number(body.engineSize);
  if (body.description) payload.description = body.description;
  if (body.features) payload.features = body.features;
  if (body.status) payload.status = body.status;

  return payload;
};

export const listVehicles = async (req: Request, res: Response) => {
  const {
    make,
    model,
    price_min,
    price_max,
    fuel,
    transmission,
    postcode,
    status, // Added status
    sort = 'relevance',
    page = '1',
    per_page = '24',
  } = req.query as Record<string, string>;

  const currentPage = Math.max(1, Number(page));
  const take = Math.max(1, Number(per_page));
  const skip = (currentPage - 1) * take;

  let query = supabase.from('Vehicle').select('*', { count: 'exact' });

  // If no status provided, default to PUBLISHED for public requests.
  // If status is "all", don't filter by status.
  if (status && status !== 'all') {
    query = query.in('status', status.split(','));
  } else if (!status) {
    query = query.eq('status', 'PUBLISHED');
  }

  if (make) query = query.in('make', make.split(','));
  if (model) query = query.in('model', model.split(','));
  if (price_min) query = query.gte('price', Number(price_min));
  if (price_max) query = query.lte('price', Number(price_max));
  if (fuel) query = query.in('fuel', fuel.split(','));
  if (transmission) query = query.in('transmission', transmission.split(','));
  if (postcode) query = query.ilike('locationPostcode', `${postcode}%`);

  if (sort === 'price_asc') query = query.order('price', { ascending: true });
  else if (sort === 'price_desc') query = query.order('price', { ascending: false });
  else query = query.order('createdAt', { ascending: false });

  const { data: vehicles, error, count } = await query.range(skip, skip + take - 1);
  if (error) throw error;

  const vehicleIds = (vehicles ?? []).map((v) => v.id);
  const dealerIds = Array.from(new Set((vehicles ?? []).map((v) => v.dealerId)));

  const [{ data: dealers, error: dealerError }, { data: primaryImages, error: imageError }] = await Promise.all([
    dealerIds.length
      ? supabase.from('Dealer').select('*').in('id', dealerIds)
      : Promise.resolve({ data: [], error: null as any }),
    vehicleIds.length
      ? supabase.from('VehicleImage').select('vehicleId,url').in('vehicleId', vehicleIds).eq('isPrimary', true)
      : Promise.resolve({ data: [], error: null as any }),
  ]);
  if (dealerError) throw dealerError;
  if (imageError) throw imageError;

  const dealerById = new Map((dealers ?? []).map((d: any) => [d.id, d]));
  const imageByVehicleId = new Map((primaryImages ?? []).map((img: any) => [img.vehicleId, img.url]));

  const data = (vehicles ?? []).map((v) => ({
    ...v,
    dealer: dealerById.get(v.dealerId) ?? null,
    images: imageByVehicleId.get(v.id) ? [{ url: imageByVehicleId.get(v.id) }] : [],
  }));

  return res.json({ data, meta: paginate(count ?? 0, currentPage, take) });
};

export const listInventoryVehicles = async (req: AuthedRequest, res: Response) => {
  const isAdmin = req.user?.role === 'ADMIN';
  const dealerId = req.user?.dealerId ?? null;

  let query = supabase.from('Vehicle').select('*').order('createdAt', { ascending: false });

  if (!isAdmin) {
    if (!dealerId) {
      return res.json({ data: [] });
    }

    query = query.eq('dealerId', dealerId);
  }

  const { data: vehicles, error } = await query;
  if (error) throw error;

  const vehicleIds = (vehicles ?? []).map((v) => v.id);
  const dealerIds = Array.from(new Set((vehicles ?? []).map((v) => v.dealerId)));

  const [{ data: dealers, error: dealerError }, { data: images, error: imageError }] = await Promise.all([
    dealerIds.length
      ? supabase.from('Dealer').select('*').in('id', dealerIds)
      : Promise.resolve({ data: [], error: null as any }),
    vehicleIds.length
      ? supabase.from('VehicleImage').select('vehicleId,url,sortOrder,isPrimary').in('vehicleId', vehicleIds).order('sortOrder', { ascending: true })
      : Promise.resolve({ data: [], error: null as any }),
  ]);
  if (dealerError) throw dealerError;
  if (imageError) throw imageError;

  const dealerById = new Map((dealers ?? []).map((dealer: any) => [dealer.id, dealer]));
  const imagesByVehicleId = new Map<number, Array<{ url: string; sortOrder: number; isPrimary: boolean }>>();

  for (const image of images ?? []) {
    const bucket = imagesByVehicleId.get(image.vehicleId) ?? [];
    bucket.push(image);
    imagesByVehicleId.set(image.vehicleId, bucket);
  }

  return res.json({
    data: (vehicles ?? []).map((vehicle) => ({
      ...vehicle,
      dealer: dealerById.get(vehicle.dealerId) ?? null,
      images: (imagesByVehicleId.get(vehicle.id) ?? []).map((image) => ({
        url: image.url,
        sortOrder: image.sortOrder,
        isPrimary: image.isPrimary,
      })),
    })),
  });
};

export const getVehicle = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { data: vehicle, error } = await supabase.from('Vehicle').select('*').eq('id', id).maybeSingle();
  if (error) throw error;

  if (!vehicle || vehicle.status !== 'PUBLISHED') {
    return res.status(404).json({ message: 'Vehicle not found' });
  }

  const [{ data: dealer, error: dealerError }, { data: images, error: imageError }] = await Promise.all([
    supabase.from('Dealer').select('*').eq('id', vehicle.dealerId).maybeSingle(),
    supabase.from('VehicleImage').select('*').eq('vehicleId', id).order('sortOrder', { ascending: true }),
  ]);
  if (dealerError) throw dealerError;
  if (imageError) throw imageError;

  return res.json({ ...vehicle, dealer, images: images ?? [] });
};

export const createVehicle = async (req: AuthedRequest, res: Response) => {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Only admins can upload vehicles' });
  }

  let dealerId = req.user.dealerId;

  // Admins can specify a dealer
  if (req.user.role === 'ADMIN' && req.body.dealerId) {
    dealerId = Number(req.body.dealerId);
  }

  if (!dealerId) {
    const { data: officialDealer, error: officialDealerError } = await supabase
      .from('Dealer')
      .select('id')
      .eq('slug', 'car-bazaar-official')
      .maybeSingle();
    if (officialDealerError) throw officialDealerError;

    if (officialDealer) {
      dealerId = officialDealer.id;
    } else {
      const { data: newDealer, error: dealerError } = await supabase
        .from('Dealer')
        .insert({
          name: 'Car Baazar Official',
          slug: 'car-bazaar-official',
          phone: '+256700000000',
          email: 'admin@carbaazar.com',
          address: 'Kampala',
          postcode: '00000',
          status: 'ACTIVE',
        })
        .select('id')
        .single();
      if (dealerError) throw dealerError;
      dealerId = newDealer.id;
    }
  }

  const { data: vehicle, error } = await supabase
    .from('Vehicle')
    .insert({
      status: 'DRAFT',
      ...buildVehiclePayload(req.body as Record<string, unknown>),
      dealerId,
    })
    .select('*')
    .single();
  if (error) throw error;

  if (Array.isArray(req.files) && req.files.length > 0) {
    const files = req.files as any[];
    for (let i = 0; i < files.length; i += 1) {
      const url = await uploadImage(files[i], 'marketplace/vehicles');
      const { error: imageError } = await supabase.from('VehicleImage').insert({
        vehicleId: vehicle.id,
        url,
        sortOrder: i,
        isPrimary: i === 0,
      });
      if (imageError) throw imageError;
    }
  }

  return res.status(201).json(vehicle);
};

export const updateVehicle = async (req: AuthedRequest, res: Response) => {
  const id = Number(req.params.id);
  const { data: vehicle, error: vehicleError } = await supabase
    .from('Vehicle')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (vehicleError) throw vehicleError;

  if (!vehicle) return res.status(404).json({ message: 'Not found' });
  if (req.user?.role !== 'ADMIN' && vehicle.dealerId !== req.user?.dealerId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { data: updated, error } = await supabase
    .from('Vehicle')
    .update(buildVehiclePayload(req.body as Record<string, unknown>))
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw error;
  return res.json(updated);
};

export const deleteVehicle = async (req: AuthedRequest, res: Response) => {
  const id = Number(req.params.id);
  const { data: vehicle, error: vehicleError } = await supabase
    .from('Vehicle')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (vehicleError) throw vehicleError;

  if (!vehicle) return res.status(404).json({ message: 'Not found' });
  if (req.user?.role !== 'ADMIN' && vehicle.dealerId !== req.user?.dealerId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { data: images, error: imageError } = await supabase
    .from('VehicleImage')
    .select('url')
    .eq('vehicleId', id);
  if (imageError) throw imageError;

  for (const img of images ?? []) {
    await deleteImageByUrl(img.url);
  }

  const { error } = await supabase.from('Vehicle').delete().eq('id', id);
  if (error) throw error;
  return res.json({ message: 'Deleted' });
};

export const publishVehicle = async (req: AuthedRequest, res: Response) => {
  const id = Number(req.params.id);
  const { data: vehicle, error: vehicleError } = await supabase
    .from('Vehicle')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (vehicleError) throw vehicleError;

  if (!vehicle) return res.status(404).json({ message: 'Not found' });
  if (req.user?.role !== 'ADMIN' && vehicle.dealerId !== req.user?.dealerId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { data: published, error } = await supabase
    .from('Vehicle')
    .update({ status: 'PUBLISHED' })
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw error;
  return res.json(published);
};

export const archiveVehicle = async (req: AuthedRequest, res: Response) => {
  const id = Number(req.params.id);
  const { data: vehicle, error: vehicleError } = await supabase
    .from('Vehicle')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (vehicleError) throw vehicleError;

  if (!vehicle) return res.status(404).json({ message: 'Not found' });
  if (req.user?.role !== 'ADMIN' && vehicle.dealerId !== req.user?.dealerId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { data: archived, error } = await supabase
    .from('Vehicle')
    .update({ status: 'ARCHIVED' })
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw error;
  return res.json(archived);
};
