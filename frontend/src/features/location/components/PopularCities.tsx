import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { MapPin } from "lucide-react-native";
import { Colors, BorderRadius, Spacing } from "../../../constants/theme";
import { CityItem } from "../types/location.types";

interface PopularCitiesProps {
  cities: CityItem[];
  selectedCityId: string | null;
  onSelect: (city: CityItem) => void;
}

export const PopularCities: React.FC<PopularCitiesProps> = ({ cities, selectedCityId, onSelect }) => {
  if (cities.length === 0) return null;
  return (
    <View>
      <Text style={styles.label}>Popular Cities</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {cities.map((city) => {
          const selected = city.id === selectedCityId;
          return (
            <TouchableOpacity
              key={city.id}
              activeOpacity={0.75}
              onPress={() => onSelect(city)}
              style={[styles.pill, selected && styles.pillSelected]}
            >
              <MapPin size={12} color={selected ? "#FFF" : Colors.primary} style={{ marginRight: 4 }} />
              <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{city.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: Spacing.sm,
  },
  scroll: {
    paddingRight: Spacing.lg,
    gap: Spacing.sm,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  pillSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pillText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.primary,
  },
  pillTextSelected: {
    color: "#FFF",
  },
});
