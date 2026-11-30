import { Controller, Get, Post, Param, Query, Body, UsePipes, ValidationPipe } from "@nestjs/common";
import { LocationsService } from "./locations.service";
import { SearchCitiesDto, ResolveLocationDto, SavePreferenceDto } from "./locations.dto";

@Controller("locations")
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  /** GET /api/v1/locations/cities */
  @Get("cities")
  getCities(@Query("page") page?: string, @Query("limit") limit?: string) {
    return this.locationsService.getAllCities(Number(page) || 1, Number(limit) || 50);
  }

  /** GET /api/v1/locations/cities/popular */
  @Get("cities/popular")
  getPopular() {
    return this.locationsService.getPopularCities();
  }

  /** GET /api/v1/locations/cities/search?q= */
  @Get("cities/search")
  @UsePipes(new ValidationPipe({ transform: true }))
  searchCities(@Query() query: SearchCitiesDto) {
    return this.locationsService.searchCities(query);
  }

  /** GET /api/v1/locations/cities/:cityId/areas */
  @Get("cities/:cityId/areas")
  getAreas(@Param("cityId") cityId: string) {
    return this.locationsService.getCityAreas(cityId);
  }

  /** GET /api/v1/locations/resolve?latitude=&longitude= */
  @Get("resolve")
  @UsePipes(new ValidationPipe({ transform: true }))
  resolve(@Query() query: ResolveLocationDto) {
    return this.locationsService.resolveCoordinates(query);
  }

  /** POST /api/v1/locations/preferences */
  @Post("preferences")
  savePreference(@Body() body: SavePreferenceDto) {
    return this.locationsService.savePreference(body);
  }
}
