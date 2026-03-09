export type VehicleType = "CAR" | "VAN";
export type VehicleStatus = "DRAFT" | "PUBLISHED" | "SOLD" | "ARCHIVED";
export type Fuel = "PETROL" | "DIESEL" | "HYBRID" | "ELECTRIC";
export type Transmission = "MANUAL" | "AUTOMATIC";
export type EnquiryStatus = "NEW" | "CONTACTED" | "TEST_DRIVE" | "NEGOTIATION" | "WON" | "LOST";

export type Vehicle = {
  id: string;
  slug: string;
  type: VehicleType;
  status: VehicleStatus;
  make: string;
  model: string;
  trim: string;
  year: number;
  price: number;
  mileage: number;
  fuel: Fuel;
  transmission: Transmission;
  bodyType: string;
  color: string;
  condition?: string;
  city?: string;
  postcode: string;
  description: string;
  features: string | string[];
  images: string[] | { url: string }[];
  dealerId: string;
  createdAt: string;
};

export type Dealer = {
  id: string | number;
  slug: string;
  name: string;
  city: string;
  postcode: string;
  phone: string;
  email: string;
  logo?: string;
  logoUrl?: string;
  address?: string;
  description: string;
  status: "PENDING" | "ACTIVE" | "DISABLED";
};

export type Enquiry = {
  id: string;
  vehicleId: string;
  dealerId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  publishedAt: string;
};

export type UserRole = "guest" | "DEALER_OWNER" | "DEALER_MANAGER" | "DEALER_SALES" | "DEALER_VIEWER" | "ADMIN" | "BUYER";

export type User = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  dealerId?: number | null;
};

export type VehicleFilters = {
  q?: string;
  type?: VehicleType;
  make?: string;
  model?: string;
  priceMin?: number;
  priceMax?: number;
  yearMin?: number;
  yearMax?: number;
  mileageMax?: number;
  fuel?: Fuel;
  transmission?: Transmission;
  bodyType?: string;
  distance?: number;
  postcode?: string;
  sort?: "relevance" | "price_asc" | "price_desc" | "newest" | "mileage";
  page?: number;
  perPage?: number;
};
