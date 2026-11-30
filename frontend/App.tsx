import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Colors } from "./src/constants/theme";
import { BottomTabBar, TabKey } from "./src/navigation/BottomTabBar";
import { HomeScreen } from "./src/screens/HomeScreen";
import { DealsScreen } from "./src/screens/DealsScreen";
import { JobsScreen } from "./src/screens/JobsScreen";
import { PhonebookScreen } from "./src/screens/PhonebookScreen";
import { BusinessDashboardScreen } from "./src/screens/BusinessDashboardScreen";
import { DealerCatalogScreen } from "./src/screens/DealerCatalogScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { OtpBottomSheet } from "./src/components/common/OtpBottomSheet";
import { LocationScreen } from "./src/features/location/screens/LocationScreen";
import { cityStorage } from "./src/services/storage/cityStorage";
import { useAuthStore } from "./src/store/authStore";

type AppStage = "loading" | "location" | "main";

export default function App() {
  const [appStage, setAppStage] = useState<AppStage>("loading");
  const [currentTab, setCurrentTab] = useState<TabKey>("home");
  const [showDealerCatalog, setShowDealerCatalog] = useState(false);
  const { role } = useAuthStore();

  // On mount: check if city is already saved
  useEffect(() => {
    (async () => {
      try {
        const saved = await cityStorage.load();
        setAppStage(saved ? "main" : "location");
      } catch {
        setAppStage("location");
      }
    })();
  }, []);

  const handleCityConfirmed = () => setAppStage("main");

  if (appStage === "loading") {
    // Blank white while checking storage (< 100ms typically)
    return (
      <SafeAreaProvider>
        <View style={styles.loadingScreen} />
      </SafeAreaProvider>
    );
  }

  if (appStage === "location") {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <LocationScreen onCityConfirmed={handleCityConfirmed} />
        {/* OTP sheet available on location screen too */}
        <OtpBottomSheet />
      </SafeAreaProvider>
    );
  }

  // ─── Main App ───
  const renderActiveScreen = () => {
    if (showDealerCatalog) {
      return <DealerCatalogScreen onBack={() => setShowDealerCatalog(false)} />;
    }
    switch (currentTab) {
      case "home":
        return (
          <HomeScreen
            onNavigateToDeals={() => setCurrentTab("deals")}
            onNavigateToBusiness={() => setCurrentTab("business")}
          />
        );
      case "deals":
        return <DealsScreen />;
      case "jobs":
        return <JobsScreen />;
      case "phonebook":
        return <PhonebookScreen />;
      case "business":
        return (
          <BusinessDashboardScreen
            onNavigateToDealerCatalog={() => setShowDealerCatalog(true)}
          />
        );
      case "profile":
      default:
        return <ProfileScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="dark" />
        {renderActiveScreen()}

        {!showDealerCatalog && (
          <BottomTabBar
            currentTab={currentTab}
            onTabChange={(tab) => {
              setShowDealerCatalog(false);
              setCurrentTab(tab);
            }}
          />
        )}

        {/* Global Frictionless OTP Login Sheet */}
        <OtpBottomSheet />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
