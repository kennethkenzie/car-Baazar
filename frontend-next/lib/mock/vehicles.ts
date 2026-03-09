import { Vehicle } from "@/lib/types";

const base: Omit<Vehicle, "id" | "slug" | "make" | "model" | "trim" | "price" | "mileage" | "year" | "images" | "dealerId" | "type"> = {
  status: "PUBLISHED",
  fuel: "PETROL",
  transmission: "MANUAL",
  bodyType: "Hatchback",
  color: "Blue",
  postcode: "E1 6AN",
  description: "Low-mileage approved used vehicle with full service history and 12-month warranty.",
  features: ["Apple CarPlay", "Reverse camera", "Heated seats", "Cruise control"],
  createdAt: "2026-02-20T10:00:00.000Z"
};

export const vehicles: Vehicle[] = [
  {
    ...base,
    id: "v1",
    slug: "audi-a3-se-2021-1",
    type: "CAR",
    make: "Audi",
    model: "A3",
    trim: "SE",
    year: 2021,
    price: 19250,
    mileage: 28400,
    fuel: "PETROL",
    transmission: "AUTOMATIC",
    bodyType: "Hatchback",
    dealerId: "d1",
    images: [
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    ...base,
    id: "v2",
    slug: "bmw-3-series-sport-2020-2",
    type: "CAR",
    make: "BMW",
    model: "3 Series",
    trim: "Sport",
    year: 2020,
    price: 22890,
    mileage: 34900,
    fuel: "DIESEL",
    transmission: "AUTOMATIC",
    bodyType: "Saloon",
    dealerId: "d1",
    images: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    ...base,
    id: "v3",
    slug: "ford-focus-zetec-2019-3",
    type: "CAR",
    make: "Ford",
    model: "Focus",
    trim: "Zetec",
    year: 2019,
    price: 12995,
    mileage: 51200,
    fuel: "PETROL",
    transmission: "MANUAL",
    bodyType: "Hatchback",
    dealerId: "d2",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592853598062-2f6a4b92d7cb?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    ...base,
    id: "v4",
    slug: "vw-golf-life-2022-4",
    type: "CAR",
    make: "Volkswagen",
    model: "Golf",
    trim: "Life",
    year: 2022,
    price: 21500,
    mileage: 16100,
    fuel: "HYBRID",
    transmission: "AUTOMATIC",
    bodyType: "Hatchback",
    dealerId: "d2",
    images: [
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613214150388-cfc7e5f9f192?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    ...base,
    id: "v5",
    slug: "mercedes-vito-pro-2021-5",
    type: "VAN",
    make: "Mercedes-Benz",
    model: "Vito",
    trim: "Pro",
    year: 2021,
    price: 24995,
    mileage: 42300,
    fuel: "DIESEL",
    transmission: "MANUAL",
    bodyType: "Panel Van",
    dealerId: "d3",
    images: [
      "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    ...base,
    id: "v6",
    slug: "ford-transit-custom-2020-6",
    type: "VAN",
    make: "Ford",
    model: "Transit Custom",
    trim: "Trend",
    year: 2020,
    price: 19950,
    mileage: 60900,
    fuel: "DIESEL",
    transmission: "MANUAL",
    bodyType: "Panel Van",
    dealerId: "d3",
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549317336-206569e8475c?q=80&w=1200&auto=format&fit=crop"
    ]
  }
];
