import { CityItem, AreaItem, ResolvedCity } from "../types/location.types";

// Read from EXPO_PUBLIC_API_URL on Vercel/web, or fallback to localhost:3001 for local dev
const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:3001/api/v1";

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  pagination?: { total: number; page: number; limit: number; totalPages: number };
}

async function apiFetch<T>(path: string): Promise<ApiResponse<T>> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export const locationService = {
  async getCities(page = 1, limit = 50): Promise<CityItem[]> {
    const res = await apiFetch<CityItem[]>(`/locations/cities?page=${page}&limit=${limit}`);
    return res.data ?? [];
  },

  async getPopularCities(): Promise<CityItem[]> {
    const res = await apiFetch<CityItem[]>("/locations/cities/popular");
    return res.data ?? [];
  },

  async searchCities(query: string): Promise<CityItem[]> {
    if (!query.trim()) return [];
    const res = await apiFetch<CityItem[]>(
      `/locations/cities/search?q=${encodeURIComponent(query)}`
    );
    return res.data ?? [];
  },

  async getAreas(cityId: string): Promise<AreaItem[]> {
    const res = await apiFetch<AreaItem[]>(`/locations/cities/${cityId}/areas`);
    return res.data ?? [];
  },

  async resolveCoordinates(lat: number, lon: number): Promise<ResolvedCity | null> {
    const res = await apiFetch<ResolvedCity>(
      `/locations/resolve?latitude=${lat}&longitude=${lon}`
    );
    if (res.success && res.data) return res.data;
    return { available: false };
  },

  async savePreference(payload: {
    userId: string;
    cityId: string;
    areaId?: string;
    latitude?: number;
    longitude?: number;
    locationSource?: string;
  }): Promise<void> {
    await fetch(`${BASE_URL}/locations/preferences`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  },
};
