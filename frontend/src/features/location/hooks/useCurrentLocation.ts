import { useState, useCallback } from "react";
import * as Location from "expo-location";
import { LocationDetectionState } from "../types/location.types";
import { locationService } from "../services/location.service";

export function useCurrentLocation() {
  const [state, setState] = useState<LocationDetectionState>({
    permissionStatus: "idle",
    detectionStatus: "idle",
    resolvedCity: null,
    errorMessage: null,
  });

  const requestAndDetect = useCallback(async () => {
    // Step 1: Request permission
    setState((s) => ({ ...s, permissionStatus: "requesting", detectionStatus: "detecting", errorMessage: null }));

    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status === "denied") {
      // Check if permanently denied (canAskAgain = false)
      const { canAskAgain } = await Location.getForegroundPermissionsAsync();
      setState((s) => ({
        ...s,
        permissionStatus: canAskAgain ? "denied" : "denied_forever",
        detectionStatus: "idle",
        errorMessage: canAskAgain
          ? "Location permission denied. Please use manual search."
          : "Permission permanently denied. Open settings to enable location.",
      }));
      return;
    }

    if (status !== "granted") {
      setState((s) => ({ ...s, permissionStatus: "unavailable", detectionStatus: "error", errorMessage: "Location unavailable on this device." }));
      return;
    }

    setState((s) => ({ ...s, permissionStatus: "granted" }));

    // Step 2: Get GPS coordinates
    try {
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const { latitude, longitude } = loc.coords;

      setState((s) => ({ ...s, detectionStatus: "resolving" }));

      // Step 3: Resolve city from backend
      const resolved = await locationService.resolveCoordinates(latitude, longitude);
      if (!resolved || !resolved.available) {
        setState((s) => ({
          ...s,
          detectionStatus: "not_serviceable",
          resolvedCity: resolved ?? { available: false },
          errorMessage: "CITYMART is not yet in your area. Please select a city manually.",
        }));
        return;
      }

      setState((s) => ({
        ...s,
        detectionStatus: "resolved",
        resolvedCity: resolved,
        errorMessage: null,
      }));
    } catch (err: any) {
      // GPS disabled or network failure
      const isGpsOff = err?.code === 2 || err?.message?.includes("unavailable");
      setState((s) => ({
        ...s,
        detectionStatus: "error",
        errorMessage: isGpsOff
          ? "GPS is disabled. Enable location services or select your city manually."
          : "Could not detect location. Check your connection and try again.",
      }));
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      permissionStatus: "idle",
      detectionStatus: "idle",
      resolvedCity: null,
      errorMessage: null,
    });
  }, []);

  return { state, requestAndDetect, reset };
}
