import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Linking, ActivityIndicator } from "react-native";
import { MapPin, AlertCircle, Navigation } from "lucide-react-native";
import { Colors, BorderRadius, Spacing, Shadows } from "../../../constants/theme";
import { DetectionStatus, PermissionStatus } from "../types/location.types";

interface LocationPermissionCardProps {
  permissionStatus: PermissionStatus;
  detectionStatus: DetectionStatus;
  errorMessage: string | null;
  resolvedCityName?: string;
  onPress: () => void;
}

export const LocationPermissionCard: React.FC<LocationPermissionCardProps> = ({
  permissionStatus,
  detectionStatus,
  errorMessage,
  resolvedCityName,
  onPress,
}) => {
  const isLoading = detectionStatus === "detecting" || detectionStatus === "resolving";
  const isResolved = detectionStatus === "resolved" && resolvedCityName;
  const isDeniedForever = permissionStatus === "denied_forever";

  const getIcon = () => {
    if (isResolved) return <MapPin size={20} color={Colors.success} />;
    if (errorMessage) return <AlertCircle size={20} color={Colors.warning} />;
    return <Navigation size={20} color={Colors.primary} />;
  };

  const getTitle = () => {
    if (isLoading && detectionStatus === "detecting") return "Getting your location...";
    if (isLoading && detectionStatus === "resolving") return "Finding your city...";
    if (isResolved) return `Detected: ${resolvedCityName}`;
    if (errorMessage) return errorMessage;
    return "Use My Current Location";
  };

  const getSubtitle = () => {
    if (isResolved) return "Tap again to change city using GPS";
    if (isDeniedForever) return "Tap to open Settings and allow location";
    if (permissionStatus === "denied") return "Search or select your city below";
    return "One tap detection — fastest way to find your city";
  };

  const handlePress = () => {
    if (isDeniedForever) {
      Linking.openSettings();
    } else {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={isLoading ? 1 : 0.8}
      onPress={isLoading ? undefined : handlePress}
      style={[styles.card, isResolved && styles.cardSuccess, errorMessage && !isResolved && styles.cardWarning]}
    >
      <View style={[styles.iconBox, isResolved && styles.iconBoxSuccess]}>
        {isLoading ? (
          <ActivityIndicator size="small" color={Colors.primary} />
        ) : (
          getIcon()
        )}
      </View>
      <View style={styles.textBox}>
        <Text style={[styles.title, isResolved && styles.titleSuccess]} numberOfLines={2}>{getTitle()}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>{getSubtitle()}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1.5,
    borderColor: Colors.primary + "30",
    ...Shadows.subtle,
  },
  cardSuccess: {
    backgroundColor: Colors.successLight,
    borderColor: Colors.success + "40",
  },
  cardWarning: {
    backgroundColor: Colors.warningLight,
    borderColor: Colors.warning + "40",
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary + "15",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  iconBoxSuccess: {
    backgroundColor: Colors.success + "15",
  },
  textBox: { flex: 1 },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 2,
  },
  titleSuccess: { color: Colors.success },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
});
