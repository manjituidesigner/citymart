import { Controller, Get } from "@nestjs/common";
import { PrismaService } from "./common/prisma.service";

@Controller()
export class AppController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  getRoot() {
    return {
      status: "online",
      service: "CityMart Backend API",
      version: "1.0.0",
      timestamp: new Date().toISOString(),
      routes: {
        health: "/health",
        popularCities: "/api/v1/locations/cities/popular",
        allCities: "/api/v1/locations/cities",
        searchCities: "/api/v1/locations/cities/search?q=",
        resolveGPS: "/api/v1/locations/resolve?latitude=&longitude=",
      },
    };
  }

  @Get("health")
  async getHealth() {
    const hasDbUrl = Boolean(process.env.DATABASE_URL);
    let dbStatus = "unknown";
    let cityCount = 0;
    let dbError: string | null = null;

    if (!hasDbUrl) {
      dbStatus = "missing_DATABASE_URL";
      dbError = "DATABASE_URL environment variable is not set in Vercel.";
    } else {
      try {
        cityCount = await this.prisma.city.count();
        dbStatus = "connected";
      } catch (err: any) {
        dbStatus = "error";
        dbError = err?.message || String(err);
      }
    }

    return {
      status: dbStatus === "connected" ? "healthy" : "degraded",
      database: {
        status: dbStatus,
        configured: hasDbUrl,
        cityCount,
        error: dbError,
      },
      environment: process.env.NODE_ENV || "development",
      timestamp: new Date().toISOString(),
    };
  }
}
