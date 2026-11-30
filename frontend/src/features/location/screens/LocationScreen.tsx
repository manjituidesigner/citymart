import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
  Platform,
  KeyboardAvoidingView,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { MapPin, ChevronRight, LogIn } from "lucide-react-native";
import { Colors, Spacing, BorderRadius, Shadows } from "../../../constants/theme";
import { CityItem, SavedCityPreference } from "../types/location.types";
import { locationService } from "../services/location.service";
import { cityStorage } from "../../../services/storage/cityStorage";
import { useCurrentLocation } from "../hooks/useCurrentLocation";
import { LocationIllustration } from "../components/LocationIllustration";
import { CitySearchInput } from "../components/CitySearchInput";
import { CityListItem } from "../components/CityListItem";
import { PopularCities } from "../components/PopularCities";
import { LocationPermissionCard } from "../components/LocationPermissionCard";
import { useAuthStore } from "../../../store/authStore";
import { useLocationStore } from "../../../store/locationStore";

interface LocationScreenProps {
  onCityConfirmed: () => void;
}

export const LocationScreen: React.FC<LocationScreenProps> = ({ onCityConfirmed }) => {
  const { openOtpModal, isLoggedIn, user } = useAuthStore();
  const { setCity } = useLocationStore();

  const [popularCities, setPopularCities] = useState<CityItem[]>([]);
  const [searchResults, setSearchResults] = useState<CityItem[]>([]);
  const [selectedCity, setSelectedCity] = useState<CityItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Use useState for Animated values to avoid ref.current access during render
  const [headerOpacity] = useState(() => new Animated.Value(0));
  const [contentTranslate] = useState(() => new Animated.Value(30));

  const { state: locationState, requestAndDetect } = useCurrentLocation();

  // Entrance animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(contentTranslate, { toValue: 0, useNativeDriver: true, tension: 55, friction: 9 }),
    ]).start();
  }, [headerOpacity, contentTranslate]);

  // Load popular cities on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const cities = await locationService.getPopularCities();
        if (mounted) setPopularCities(cities);
      } catch {
        if (mounted) {
          setPopularCities([
            { id: "mock-rohtak", name: "Rohtak", slug: "rohtak", state: "Haryana", country: "India", isPopular: true },
            { id: "mock-jaipur", name: "Jaipur", slug: "jaipur", state: "Rajasthan", country: "India", isPopular: true },
            { id: "mock-indore", name: "Indore", slug: "indore", state: "Madhya Pradesh", country: "India", isPopular: true },
            { id: "mock-meerut", name: "Meerut", slug: "meerut", state: "Uttar Pradesh", country: "India", isPopular: true },
            { id: "mock-delhi", name: "Delhi NCR", slug: "delhi-ncr", state: "Delhi", country: "India", isPopular: true },
            { id: "mock-chandigarh", name: "Chandigarh", slug: "chandigarh", state: "Punjab", country: "India", isPopular: false },
          ]);
        }
      } finally {
        if (mounted) setPageLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  // Auto-select GPS resolved city — use a ref to track last resolved city to avoid double-setting
  const lastResolvedId = useRef<string | null>(null);
  useEffect(() => {
    if (
      locationState.detectionStatus === "resolved" &&
      locationState.resolvedCity?.city &&
      locationState.resolvedCity.city.id !== lastResolvedId.current
    ) {
      lastResolvedId.current = locationState.resolvedCity.city.id;
      setSelectedCity(locationState.resolvedCity.city);
      setSearchQuery("");
      setSearchResults([]);
    }
  }, [locationState.detectionStatus, locationState.resolvedCity]);

  // Debounced search — all setState calls must be inside async callbacks, not effect body
  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    const q = searchQuery.trim();
    if (!q) {
      const id = setTimeout(() => { setSearchResults([]); setIsSearching(false); }, 0);
      return () => clearTimeout(id);
    }
    // Delay the entire state update sequence into the timer callback
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const results = await locationService.searchCities(searchQuery);
        setSearchResults(results);
      } catch {
        setSearchResults(
          popularCities.filter(
            (c) => c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
          )
        );
      } finally {
        setIsSearching(false);
      }
    }, 150);
    searchTimer.current = timer;
    return () => clearTimeout(timer);
  }, [searchQuery, popularCities]);

  const handleSelectCity = useCallback((city: CityItem) => {
    setSelectedCity(city);
    setSearchQuery("");
    setSearchResults([]);
    Keyboard.dismiss();
  }, []);

  const handleContinue = useCallback(async () => {
    if (!selectedCity) return;
    setIsContinuing(true);
    try {
      const selectionSource: SavedCityPreference["selectionSource"] =
        locationState.detectionStatus === "resolved" ? "gps" :
        popularCities.some((p) => p.id === selectedCity.id) ? "popular" : "manual";

      const pref: SavedCityPreference = {
        cityId: selectedCity.id,
        cityName: selectedCity.name,
        state: selectedCity.state,
        country: selectedCity.country,
        selectionSource,
        selectedAt: new Date().toISOString(),
      };
      await cityStorage.save(pref);

      // Sync to backend if logged in (non-blocking)
      if (isLoggedIn && user?.id) {
        locationService
          .savePreference({ userId: user.id, cityId: selectedCity.id, locationSource: selectionSource })
          .catch(() => {});
      }

      // Update location store
      setCity({
        id: selectedCity.id,
        name: selectedCity.name,
        state: selectedCity.state,
        latitude: 0,
        longitude: 0,
        popularMarkets: [],
      });

      onCityConfirmed();
    } catch {
      setIsContinuing(false);
    }
  }, [selectedCity, isLoggedIn, user, locationState.detectionStatus, popularCities, setCity, onCityConfirmed]);

  const displayList = searchQuery.trim() ? searchResults : [];
  const resolvedCityName = locationState.resolvedCity?.city?.name ?? undefined;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
        <StatusBar style="dark" />

        {/* Header */}
        <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
          <View>
            <Text style={styles.headerEyebrow}>📍 CITYMART</Text>
            <Text style={styles.headerTitle}>{"Let\u2019s find your city"}</Text>
            <Text style={styles.headerSubtitle}>{"Discover stores, deals & services near you"}</Text>
          </View>
          {!isLoggedIn ? (
            <TouchableOpacity
              style={styles.loginBtn}
              onPress={() => openOtpModal("sign in to sync your city")}
              activeOpacity={0.8}
            >
              <LogIn size={15} color={Colors.primary} />
              <Text style={styles.loginBtnText}>Sign In</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.greetingBadge}>
              <Text style={styles.greetingText}>{"👋 " + (user?.fullName?.split(" ")[0] ?? "")}</Text>
            </View>
          )}
        </Animated.View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={{ transform: [{ translateY: contentTranslate }] }}>
            {/* Illustration */}
            <View style={styles.illustrationBox}>
              {pageLoading ? (
                <ActivityIndicator size="large" color={Colors.primary} />
              ) : (
                <LocationIllustration />
              )}
            </View>

            {/* GPS Card */}
            <View style={styles.section}>
              <LocationPermissionCard
                permissionStatus={locationState.permissionStatus}
                detectionStatus={locationState.detectionStatus}
                errorMessage={locationState.errorMessage}
                resolvedCityName={resolvedCityName}
                onPress={requestAndDetect}
              />
            </View>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or search manually</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Search */}
            <View style={styles.section}>
              <CitySearchInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                onClear={() => { setSearchQuery(""); setSearchResults([]); }}
                isLoading={isSearching}
                placeholder="Type your city name..."
              />
            </View>

            {/* Search results */}
            {displayList.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Search Results</Text>
                {displayList.map((city) => (
                  <CityListItem
                    key={city.id}
                    city={city}
                    isSelected={selectedCity?.id === city.id}
                    onSelect={handleSelectCity}
                  />
                ))}
              </View>
            )}

            {searchQuery.trim().length > 0 && displayList.length === 0 && !isSearching && (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>{"No cities found for \"" + searchQuery + "\""}</Text>
                <Text style={styles.emptySubtext}>Try a different spelling or browse popular cities below</Text>
              </View>
            )}

            {/* Popular Cities */}
            {!searchQuery.trim() && (
              <View style={styles.section}>
                <PopularCities
                  cities={popularCities}
                  selectedCityId={selectedCity?.id ?? null}
                  onSelect={handleSelectCity}
                />
              </View>
            )}

            {/* Selected city confirmation */}
            {selectedCity && (
              <View style={styles.confirmBox}>
                <MapPin size={16} color={Colors.primary} />
                <Text style={styles.confirmText}>
                  {"Selected: "}
                  <Text style={styles.confirmCity}>{selectedCity.name + ", " + selectedCity.state}</Text>
                </Text>
              </View>
            )}

            {/* Bottom spacing for button */}
            <View style={{ height: 100 }} />
          </Animated.View>
        </ScrollView>

        {/* Continue Button (sticky bottom) */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            activeOpacity={selectedCity ? 0.85 : 1}
            onPress={selectedCity ? handleContinue : undefined}
            style={[styles.continueBtn, !selectedCity && styles.continueBtnDisabled]}
          >
            {isContinuing ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <Text style={[styles.continueBtnText, !selectedCity && styles.continueBtnTextDisabled]}>
                  {selectedCity ? ("Continue with " + selectedCity.name) : "Select a City to Continue"}
                </Text>
                {selectedCity && <ChevronRight size={20} color="#FFF" style={{ marginLeft: 4 }} />}
              </>
            )}
          </TouchableOpacity>

          {!isLoggedIn && (
            <Text style={styles.guestNote}>
              Continue as guest — no account needed to browse
            </Text>
          )}
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerEyebrow: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.primary,
    letterSpacing: 1,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  loginBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    gap: 4,
  },
  loginBtnText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.primary,
  },
  greetingBadge: {
    backgroundColor: Colors.successLight,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
  },
  greetingText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.success,
  },

  scroll: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
  },

  illustrationBox: {
    alignItems: "center",
    marginBottom: Spacing.xxl,
    paddingVertical: Spacing.lg,
    minHeight: 180,
    justifyContent: "center",
  },

  section: {
    marginBottom: Spacing.lg,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: Spacing.sm,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    fontSize: 12,
    color: Colors.textMuted,
    marginHorizontal: Spacing.md,
    fontWeight: "500",
  },

  emptyBox: {
    alignItems: "center",
    paddingVertical: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  emptyText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
  },
  emptySubtext: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 4,
    textAlign: "center",
  },

  confirmBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.primary + "25",
  },
  confirmText: {
    fontSize: 13,
    color: Colors.textSecondary,
    flex: 1,
  },
  confirmCity: {
    color: Colors.primary,
    fontWeight: "700",
  },

  bottomBar: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    ...Shadows.floating,
  },
  continueBtn: {
    flexDirection: "row",
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.floating,
  },
  continueBtnDisabled: {
    backgroundColor: Colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  continueBtnText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFF",
    letterSpacing: -0.2,
  },
  continueBtnTextDisabled: {
    color: Colors.textMuted,
  },
  guestNote: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: "center",
    marginTop: 8,
  },
});
