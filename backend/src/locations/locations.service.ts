import { Injectable, NotFoundException, Logger } from "@nestjs/common";
import { PrismaService } from "../common/prisma.service";
import { SearchCitiesDto, ResolveLocationDto, SavePreferenceDto } from "./locations.dto";
import { ok } from "../common/response.helper";

export interface FallbackCity {
  id: string;
  name: string;
  slug: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  isPopular: boolean;
}

const FALLBACK_CITIES: FallbackCity[] = [
  { id: "city-rohtak", name: "Rohtak", slug: "rohtak", state: "Haryana", country: "India", latitude: 28.8955, longitude: 76.6066, isPopular: true },
  { id: "city-jaipur", name: "Jaipur", slug: "jaipur", state: "Rajasthan", country: "India", latitude: 26.9124, longitude: 75.7873, isPopular: true },
  { id: "city-indore", name: "Indore", slug: "indore", state: "Madhya Pradesh", country: "India", latitude: 22.7196, longitude: 75.8577, isPopular: true },
  { id: "city-meerut", name: "Meerut", slug: "meerut", state: "Uttar Pradesh", country: "India", latitude: 28.9845, longitude: 77.7064, isPopular: true },
  { id: "city-delhi", name: "Delhi NCR", slug: "delhi-ncr", state: "Delhi", country: "India", latitude: 28.7041, longitude: 77.1025, isPopular: true },
  { id: "city-chandigarh", name: "Chandigarh", slug: "chandigarh", state: "Punjab", country: "India", latitude: 30.7333, longitude: 76.7794, isPopular: false },
  { id: "city-ludhiana", name: "Ludhiana", slug: "ludhiana", state: "Punjab", country: "India", latitude: 30.9010, longitude: 75.8573, isPopular: false },
  { id: "city-ambala", name: "Ambala", slug: "ambala", state: "Haryana", country: "India", latitude: 30.3752, longitude: 76.7821, isPopular: false },
  { id: "city-hisar", name: "Hisar", slug: "hisar", state: "Haryana", country: "India", latitude: 29.1492, longitude: 75.7217, isPopular: false },
  { id: "city-panipat", name: "Panipat", slug: "panipat", state: "Haryana", country: "India", latitude: 29.3909, longitude: 76.9635, isPopular: false },
  { id: "city-agra", name: "Agra", slug: "agra", state: "Uttar Pradesh", country: "India", latitude: 27.1767, longitude: 78.0081, isPopular: false },
  { id: "city-varanasi", name: "Varanasi", slug: "varanasi", state: "Uttar Pradesh", country: "India", latitude: 25.3176, longitude: 82.9739, isPopular: false },
];

/** Haversine formula – returns distance in km */
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const MAX_SERVICE_RADIUS_KM = 50;

@Injectable()
export class LocationsService {
  private readonly logger = new Logger(LocationsService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getAllCities(page = 1, limit = 50) {
    try {
      const skip = (page - 1) * limit;
      const [cities, total] = await Promise.all([
        this.prisma.city.findMany({
          where: { isActive: true },
          orderBy: { name: "asc" },
          skip,
          take: limit,
          select: { id: true, name: true, slug: true, state: true, country: true, isPopular: true },
        }),
        this.prisma.city.count({ where: { isActive: true } }),
      ]);
      if (cities.length > 0) {
        return ok(cities, { total, page, limit, totalPages: Math.ceil(total / limit) });
      }
    } catch (err: any) {
      this.logger.warn(`Database query failed in getAllCities, using fallback: ${err?.message}`);
    }

    // Fallback
    const start = (page - 1) * limit;
    const slice = FALLBACK_CITIES.slice(start, start + limit);
    return ok(slice, { total: FALLBACK_CITIES.length, page, limit, totalPages: Math.ceil(FALLBACK_CITIES.length / limit) });
  }

  async getPopularCities() {
    try {
      const cities = await this.prisma.city.findMany({
        where: { isActive: true, isPopular: true },
        orderBy: { name: "asc" },
        select: { id: true, name: true, slug: true, state: true, country: true },
      });
      if (cities.length > 0) {
        return ok(cities);
      }
    } catch (err: any) {
      this.logger.warn(`Database query failed in getPopularCities, using fallback: ${err?.message}`);
    }

    // Fallback
    const pop = FALLBACK_CITIES.filter((c) => c.isPopular).map(({ id, name, slug, state, country }) => ({
      id,
      name,
      slug,
      state,
      country,
    }));
    return ok(pop);
  }

  async searchCities(dto: SearchCitiesDto) {
    const { q, page = 1, limit = 20 } = dto;
    try {
      const skip = (page - 1) * limit;
      const where = {
        isActive: true,
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { state: { contains: q, mode: "insensitive" as const } },
          { slug: { contains: q.toLowerCase().replace(/\s+/g, "-") } },
        ],
      };
      const [cities, total] = await Promise.all([
        this.prisma.city.findMany({
          where,
          orderBy: [{ isPopular: "desc" }, { name: "asc" }],
          skip,
          take: limit,
          select: { id: true, name: true, slug: true, state: true, country: true, isPopular: true },
        }),
        this.prisma.city.count({ where }),
      ]);
      if (cities.length > 0) {
        return ok(cities, { total, page, limit, totalPages: Math.ceil(total / limit) });
      }
    } catch (err: any) {
      this.logger.warn(`Database query failed in searchCities, using fallback: ${err?.message}`);
    }

    // Fallback filter
    const query = q.toLowerCase();
    const filtered = FALLBACK_CITIES.filter(
      (c) => c.name.toLowerCase().includes(query) || c.state.toLowerCase().includes(query) || c.slug.includes(query)
    );
    const start = (page - 1) * limit;
    const slice = filtered.slice(start, start + limit);
    return ok(slice, { total: filtered.length, page, limit, totalPages: Math.ceil(filtered.length / limit) });
  }

  async getCityAreas(cityId: string) {
    try {
      const city = await this.prisma.city.findFirst({ where: { id: cityId, isActive: true } });
      if (city) {
        const areas = await this.prisma.area.findMany({
          where: { cityId, isActive: true },
          orderBy: { name: "asc" },
          select: { id: true, name: true, postalCode: true, latitude: true, longitude: true },
        });
        return ok(areas);
      }
    } catch (err: any) {
      this.logger.warn(`Database query failed in getCityAreas, using fallback: ${err?.message}`);
    }

    // Fallback sample areas
    const fallbackAreas = [
      { id: "area-1", name: "Main Market", postalCode: "124001", latitude: null, longitude: null },
      { id: "area-2", name: "Railway Road", postalCode: "124001", latitude: null, longitude: null },
      { id: "area-3", name: "Bus Stand Area", postalCode: "124001", latitude: null, longitude: null },
      { id: "area-4", name: "Sector 1", postalCode: "124001", latitude: null, longitude: null },
      { id: "area-5", name: "Civil Lines", postalCode: "124001", latitude: null, longitude: null },
    ];
    return ok(fallbackAreas);
  }

  async resolveCoordinates(dto: ResolveLocationDto) {
    const { latitude, longitude } = dto;
    let cityPool = FALLBACK_CITIES;

    try {
      const dbCities = await this.prisma.city.findMany({
        where: { isActive: true },
        select: { id: true, name: true, slug: true, state: true, country: true, latitude: true, longitude: true },
      });
      if (dbCities.length > 0) {
        cityPool = dbCities as any;
      }
    } catch (err: any) {
      this.logger.warn(`Database query failed in resolveCoordinates, using fallback: ${err?.message}`);
    }

    let nearest: FallbackCity | null = null;
    let minDist = Infinity;

    for (const city of cityPool) {
      const dist = haversineKm(latitude, longitude, city.latitude, city.longitude);
      if (dist < minDist) {
        minDist = dist;
        nearest = city as FallbackCity;
      }
    }

    if (!nearest || minDist > MAX_SERVICE_RADIUS_KM) {
      return {
        success: false,
        error: "CITYMART is not yet available in your area",
        data: { available: false, nearestCityKm: nearest ? Math.round(minDist) : null },
      };
    }

    return ok({ available: true, city: nearest, distanceKm: Math.round(minDist) });
  }

  async savePreference(dto: SavePreferenceDto) {
    try {
      const pref = await this.prisma.userLocationPreference.upsert({
        where: { userId: dto.userId },
        update: {
          cityId: dto.cityId,
          areaId: dto.areaId ?? null,
          latitude: dto.latitude ?? null,
          longitude: dto.longitude ?? null,
          locationSource: dto.locationSource ?? "manual",
        },
        create: {
          userId: dto.userId,
          cityId: dto.cityId,
          areaId: dto.areaId ?? null,
          latitude: dto.latitude ?? null,
          longitude: dto.longitude ?? null,
          locationSource: dto.locationSource ?? "manual",
        },
      });
      return ok(pref);
    } catch (err: any) {
      this.logger.warn(`Failed to save preference to DB: ${err?.message}`);
      return ok({ userId: dto.userId, cityId: dto.cityId, synced: false });
    }
  }
}
