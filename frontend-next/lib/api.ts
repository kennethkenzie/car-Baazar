import { articles } from "@/lib/mock/articles";
import { dealers } from "@/lib/mock/dealers";
import { enquiries } from "@/lib/mock/enquiries";
import { vehicles } from "@/lib/mock/vehicles";
import { Article, Dealer, Enquiry, Vehicle, VehicleType, VehicleFilters, User } from "@/lib/types";

type HealthResponse = {
  status: "ok" | "degraded";
  database: "connected" | "disconnected";
  details: string;
};

async function parseApiResponse(res: Response) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return {
      message: text.startsWith("<!DOCTYPE") ? "The API returned HTML instead of JSON. Check that the backend on http://localhost:8000 is running and reachable." : text || "Unexpected response from server",
    };
  }
}

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));
const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

function requireApiBaseUrl() {
  if (!apiBaseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  return apiBaseUrl;
}

function getAuthToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem("marketplace_auth_token");
}

const sortVehicles = (items: Vehicle[], sort: VehicleFilters["sort"]) => {
  switch (sort) {
    case "price_asc":
      return [...items].sort((a, b) => a.price - b.price);
    case "price_desc":
      return [...items].sort((a, b) => b.price - a.price);
    case "newest":
      return [...items].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    case "mileage":
      return [...items].sort((a, b) => a.mileage - b.mileage);
    default:
      return items;
  }
};

export async function getVehiclesReal(filters: VehicleFilters = {}) {
  if (!apiBaseUrl) {
    return getVehicles(filters);
  }

  const queryParams = new URLSearchParams();
  if (filters.page) queryParams.set("page", String(filters.page));
  if (filters.perPage) queryParams.set("per_page", String(filters.perPage));
  if (filters.make) queryParams.set("make", filters.make);
  if (filters.model) queryParams.set("model", filters.model);
  if (filters.priceMin) queryParams.set("price_min", String(filters.priceMin));
  if (filters.priceMax) queryParams.set("price_max", String(filters.priceMax));
  if (filters.fuel) queryParams.set("fuel", filters.fuel);
  if (filters.transmission) queryParams.set("transmission", filters.transmission);
  if (filters.postcode) queryParams.set("postcode", filters.postcode);
  if (filters.sort) queryParams.set("sort", filters.sort);

  const res = await fetch(`${apiBaseUrl}/vehicles?${queryParams.toString()}`, {
    cache: "no-store",
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load vehicles");
  return {
    data: (data.data || []) as Vehicle[],
    meta: {
      total: data.meta?.totalCount ?? 0,
      page: data.meta?.currentPage ?? filters.page ?? 1,
      perPage: filters.perPage ?? 12,
      lastPage: data.meta?.totalPages ?? 1,
    }
  };
}

export async function getVehicles(filters: VehicleFilters = {}) {
  await wait();
  const page = filters.page ?? 1;
  const perPage = filters.perPage ?? 12;

  let filtered = vehicles.filter((v) => v.status === "PUBLISHED");

  if (filters.type) filtered = filtered.filter((v) => v.type === filters.type);
  if (filters.q) filtered = filtered.filter((v) => `${v.make} ${v.model} ${v.trim}`.toLowerCase().includes(filters.q!.toLowerCase()));
  if (filters.make) filtered = filtered.filter((v) => v.make === filters.make);
  if (filters.model) filtered = filtered.filter((v) => v.model === filters.model);
  if (filters.priceMin !== undefined) filtered = filtered.filter((v) => v.price >= filters.priceMin!);
  if (filters.priceMax !== undefined) filtered = filtered.filter((v) => v.price <= filters.priceMax!);
  if (filters.yearMin !== undefined) filtered = filtered.filter((v) => v.year >= filters.yearMin!);
  if (filters.yearMax !== undefined) filtered = filtered.filter((v) => v.year <= filters.yearMax!);
  if (filters.mileageMax !== undefined) filtered = filtered.filter((v) => v.mileage <= filters.mileageMax!);
  if (filters.fuel) filtered = filtered.filter((v) => v.fuel === filters.fuel);
  if (filters.transmission) filtered = filtered.filter((v) => v.transmission === filters.transmission);
  if (filters.bodyType) filtered = filtered.filter((v) => v.bodyType === filters.bodyType);
  if (filters.postcode) filtered = filtered.filter((v) => v.postcode.toLowerCase().startsWith(filters.postcode!.toLowerCase()));

  const sorted = sortVehicles(filtered, filters.sort);
  const total = sorted.length;
  const data = sorted.slice((page - 1) * perPage, page * perPage);

  return {
    data,
    meta: {
      total,
      page,
      perPage,
      lastPage: Math.max(1, Math.ceil(total / perPage))
    }
  };
}

export async function getVehicle(slug: string) {
  await wait();
  return vehicles.find((v) => v.slug === slug) ?? null;
}

export async function getSimilarVehicles(slug: string) {
  await wait(300);
  const vehicle = vehicles.find((v) => v.slug === slug);
  if (!vehicle) return [];
  return vehicles.filter((v) => v.slug !== slug && v.type === vehicle.type).slice(0, 4);
}

export async function getVehicleReal(id: string | number) {
  if (!apiBaseUrl) {
    await wait();
    return vehicles.find((v) => String(v.id) === String(id) || v.slug === String(id)) ?? null;
  }

  const res = await fetch(`${apiBaseUrl}/vehicles/${id}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load vehicle");
  return data as Vehicle & { dealer: Dealer; images: { url: string }[] };
}

export async function getSimilarVehiclesReal(id: string | number, type: VehicleType) {
  if (!apiBaseUrl) {
    await wait(300);
    return vehicles.filter((v) => String(v.id) !== String(id) && v.type === type).slice(0, 4);
  }

  const res = await fetch(`${apiBaseUrl}/vehicles?type=${type}&per_page=4`, {
    cache: "no-store",
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load similar vehicles");
  return (data.data || []).filter((v: Vehicle) => String(v.id) !== String(id)).slice(0, 4) as Vehicle[];
}

export async function getDealers() {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/dealers`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load dealers");
  return data as Dealer[];
}

export async function getDealer(slug: string): Promise<(Dealer & { inventory: Vehicle[] }) | null> {
  await wait();
  const dealer = dealers.find((d) => d.slug === slug);
  if (!dealer) return null;
  return { ...dealer, inventory: vehicles.filter((v) => v.dealerId === dealer.id) };
}

export async function getArticles(search?: string) {
  await wait();
  if (!search) return articles;
  return articles.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));
}

export async function getArticle(slug: string): Promise<Article | null> {
  await wait();
  return articles.find((a) => a.slug === slug) ?? null;
}

export async function createEnquiry(payload: Omit<Enquiry, "id" | "createdAt" | "status">) {
  await wait(500);
  return {
    ...payload,
    id: `e${Math.floor(Math.random() * 100000)}`,
    status: "NEW" as const,
    createdAt: new Date().toISOString()
  };
}

export async function createSellMyCarLead(payload: Record<string, string>) {
  await wait(500);
  return { ...payload, id: `lead-${Date.now()}` };
}

export async function getDealerEnquiries() {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/enquiries`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load enquiries");
  return data as Enquiry[];
}

export async function getDealerVehicles() {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/vehicles?status=all`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load vehicles");
  return (data.data || []) as Vehicle[];
}

export async function getDashboardKpis(dealerId = "d1") {
  await wait(300);
  const inventory = vehicles.filter((v) => v.dealerId === dealerId);
  const inbox = enquiries.filter((e) => e.dealerId === dealerId);
  return {
    activeListings: inventory.filter((v) => v.status === "PUBLISHED").length,
    draftListings: inventory.filter((v) => v.status === "DRAFT").length,
    enquiriesThisWeek: inbox.length,
    avgDaysToSell: 24
  };
}

export async function getDashboardSummary() {
  if (!apiBaseUrl) {
    const kpis = await getDashboardKpis();
    return {
      ...kpis,
      recentEnquiries: enquiries.slice(0, 5),
    };
  }

  const token = getAuthToken();
  const res = await fetch(`${apiBaseUrl}/dashboard/summary`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load dashboard summary");
  return data as {
    activeListings: number;
    draftListings: number;
    enquiriesThisWeek: number;
    avgDaysToSell: number;
    recentEnquiries: any[];
  };
}

export async function getAdminSummary() {
  await wait(350);
  return {
    dealers: dealers.length,
    pendingDealers: dealers.filter((d) => d.status === "PENDING").length,
    listingsToModerate: vehicles.filter((v) => v.status === "DRAFT").length + 3,
    totalArticles: articles.length
  };
}

export async function getDatabaseHealth(): Promise<HealthResponse> {
  if (!apiBaseUrl) {
    return {
      status: "degraded",
      database: "disconnected",
      details: "NEXT_PUBLIC_API_URL is not configured.",
    };
  }

  const res = await fetch(`${apiBaseUrl}/health`, {
    cache: "no-store",
  });

  const data = await parseApiResponse(res);
  if (!res.ok) {
    return data as HealthResponse;
  }

  return data as HealthResponse;
}

export async function createDealerReal(formData: FormData) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/dealers/me`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await parseApiResponse(res);
  if (!res.ok) {
    const validationMessage = Array.isArray(data.errors)
      ? data.errors.map((entry: { path?: string; msg?: string }) => `${entry.path ?? "field"}: ${entry.msg ?? "invalid"}`).join(", ")
      : null;
    throw new Error(validationMessage || data.message || "Failed to create dealer");
  }

  return data as Promise<{ dealer: Dealer; user: { id: number; dealerId: number } | null }>;
}

export async function getMyDealerReal() {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/dealers/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (res.status === 404) return null;
  const data = await parseApiResponse(res);
  if (!res.ok) {
    throw new Error(data.message || "Failed to load dealer profile");
  }

  return data as Promise<Dealer>;
}

export async function updateMyDealerReal(formData: FormData) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/dealers/me`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await parseApiResponse(res);
  if (!res.ok) {
    const validationMessage = Array.isArray(data.errors)
      ? data.errors.map((entry: { path?: string; msg?: string }) => `${entry.path ?? "field"}: ${entry.msg ?? "invalid"}`).join(", ")
      : null;
    throw new Error(validationMessage || data.message || "Failed to update dealer");
  }

  return data as Promise<Dealer>;
}

export async function createVehicleReal(formData: FormData) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/vehicles`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const error = await parseApiResponse(res);
    const validationMessage = Array.isArray(error.errors)
      ? error.errors.map((entry: { path?: string; msg?: string }) => `${entry.path ?? "field"}: ${entry.msg ?? "invalid"}`).join(", ")
      : null;
    throw new Error(validationMessage || error.message || "Failed to create vehicle");
  }

  return res.json();
}

export async function deleteVehicleReal(id: string | number) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/vehicles/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to delete vehicle");
  return data;
}

export async function publishVehicleReal(id: string | number) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/vehicles/${id}/publish`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to publish vehicle");
  return data;
}

export async function archiveVehicleReal(id: string | number) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/vehicles/${id}/archive`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to archive vehicle");
  return data;
}
export async function loginReal(credentials: Record<string, string>) {
  const res = await fetch(`${requireApiBaseUrl()}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials)
  });

  if (!res.ok) {
    const error = await parseApiResponse(res);
    throw new Error(error.message || "Login failed");
  }

  return parseApiResponse(res) as Promise<{ token: string; user: User }>;
}

/**
 * USER MANAGEMENT
 */
export async function getUsers() {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to load users");
  return data as (User & { createdAt: string })[];
}

export async function createUser(data: any) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await parseApiResponse(res);
  if (!res.ok) throw new Error(result.message || "Failed to create user");
  return result;
}

export async function deleteUser(id: number | string) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/users/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const result = await parseApiResponse(res);
  if (!res.ok) throw new Error(result.message || "Failed to delete user");
  return result;
}

/**
 * DEALER MANAGEMENT
 */
export async function adminCreateDealer(formData: FormData) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/dealers`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to create dealer");
  return data;
}

export async function updateDealerReal(slug: string, formData: FormData) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/dealers/${slug}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to update dealer");
  return data;
}

export async function deleteDealerReal(slug: string) {
  const token = getAuthToken();
  const res = await fetch(`${requireApiBaseUrl()}/dealers/${slug}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseApiResponse(res);
  if (!res.ok) throw new Error(data.message || "Failed to delete dealer");
  return data;
}
