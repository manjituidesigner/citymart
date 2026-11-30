export interface CityItem {
  id: string;
  name: string;
  slug: string;
  state: string;
  country: string;
  isPopular?: boolean;
}

export interface AreaItem {
  id: string;
  name: string;
  postalCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}

export interface ResolvedCity {
  available: boolean;
  city?: CityItem;
  distanceKm?: number;
  nearestCityKm?: number | null;
}

export type PermissionStatus =
  | "idle"
  | "requesting"
  | "granted"
  | "denied"
  | "denied_forever"
  | "unavailable";

export type DetectionStatus =
  | "idle"
  | "detecting"
  | "resolving"
  | "resolved"
  | "not_serviceable"
  | "error";

export interface LocationDetectionState {
  permissionStatus: PermissionStatus;
  detectionStatus: DetectionStatus;
  resolvedCity: ResolvedCity | null;
  errorMessage: string | null;
}

export interface SavedCityPreference {
  cityId: string;
  cityName: string;
  state: string;
  country: string;
  areaId?: string;
  selectionSource: "gps" | "manual" | "popular";
  selectedAt: string;
}
