import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MapPin, CheckCircle2 } from "lucide-react-native";
import { Colors, BorderRadius, Spacing } from "../../../constants/theme";
import { CityItem } from "../types/location.types";

interface CityListItemProps {
  city: CityItem;
  isSelected: boolean;
  onSelect: (city: CityItem) => void;
}

export const CityListItem: React.FC<CityListItemProps> = ({ city, isSelected, onSelect }) => (
  <TouchableOpacity
    activeOpacity={0.75}
    onPress={() => onSelect(city)}
    style={[styles.row, isSelected && styles.rowSelected]}
  >
    <View style={[styles.iconBox, isSelected && styles.iconBoxSelected]}>
      <MapPin size={16} color={isSelected ? "#FFF" : Colors.primary} />
    </View>
    <View style={styles.info}>
      <Text style={[styles.name, isSelected && styles.nameSelected]}>{city.name}</Text>
      <Text style={styles.state}>{city.state} • {city.country}</Text>
    </View>
    {isSelected && <CheckCircle2 size={20} color={Colors.primary} />}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  rowSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  iconBoxSelected: {
    backgroundColor: Colors.primary,
  },
  info: { flex: 1 },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  nameSelected: { color: Colors.primary },
  state: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
