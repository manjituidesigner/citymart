import AsyncStorage from "@react-native-async-storage/async-storage";
import { SavedCityPreference } from "../../features/location/types/location.types";

const CITY_KEY = "@citymart_city_preference";

export const cityStorage = {
  async save(pref: SavedCityPreference): Promise<void> {
    await AsyncStorage.setItem(CITY_KEY, JSON.stringify(pref));
  },

  async load(): Promise<SavedCityPreference | null> {
    const raw = await AsyncStorage.getItem(CITY_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw) as SavedCityPreference; }
    catch { return null; }
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(CITY_KEY);
  },
};
