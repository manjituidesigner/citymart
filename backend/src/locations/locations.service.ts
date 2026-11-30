import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../common/prisma.service";
import { SearchCitiesDto, ResolveLocationDto, SavePreferenceDto } from "./locations.dto";
import { ok, fail } from "../common/response.helper";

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
  constructor(private readonly prisma: PrismaService) {}

  async getAllCities(page = 1, limit = 50) {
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
    return ok(cities, { total, page, limit, totalPages: Math.ceil(total / limit) });
  }

  async getPopularCities() {
    const cities = await this.prisma.city.findMany({
      where: { isActive: true, isPopular: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true, state: true, country: true },
    });
    return ok(cities);
  }

  async searchCities(dto: SearchCitiesDto) {
    const { q, page = 1, limit = 20 } = dto;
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
    return ok(cities, { total, page, limit, totalPages: Math.ceil(total / limit) });
  }

  async getCityAreas(cityId: string) {
    const city = await this.prisma.city.findFirst({ where: { id: cityId, isActive: true } });
    if (!city) throw new NotFoundException("City not found or inactive");
    const areas = await this.prisma.area.findMany({
      where: { cityId, isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, postalCode: true, latitude: true, longitude: true },
    });
    return ok(areas);
  }

  async resolveCoordinates(dto: ResolveLocationDto) {
    const { latitude, longitude } = dto;
    const cities = await this.prisma.city.findMany({
      where: { isActive: true },
      select: { id: true, name: true, slug: true, state: true, country: true, latitude: true, longitude: true },
    });

    let nearest: (typeof cities)[0] | null = null;
    let minDist = Infinity;

    for (const city of cities) {
      const dist = haversineKm(latitude, longitude, city.latitude, city.longitude);
      if (dist < minDist) { minDist = dist; nearest = city; }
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
    const city = await this.prisma.city.findFirst({ where: { id: dto.cityId, isActive: true } });
    if (!city) throw new NotFoundException("Invalid city");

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
  }
}
