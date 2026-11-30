import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { useLocationStore } from '../../store/locationStore';
import { MapPin, Navigation, X, Check } from 'lucide-react-native';
import { City } from '../../types';

export const CitySelectorModal: React.FC = () => {
  const { currentCity, availableCities, isCityModalOpen, closeCityModal, setCity } =
    useLocationStore();
  const [query, setQuery] = useState('');

  if (!isCityModalOpen) return null;

  const filtered = availableCities.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.state.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (city: City) => {
    setCity(city);
  };

  const handleAutoDetect = () => {
    // Select first city as auto-detected GPS
    setCity(availableCities[0]);
  };

  return (
    <Modal visible={isCityModalOpen} transparent animationType="slide">
      <View style={styles.overlay}>
        <TouchableOpacity activeOpacity={1} onPress={closeCityModal} style={styles.backdrop} />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <MapPin size={20} color={Colors.primary} />
              <Text style={styles.title}>Select Your City</Text>
            </View>
            <TouchableOpacity onPress={closeCityModal} style={styles.closeBtn}>
              <X size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* GPS Auto-detect banner */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleAutoDetect}
            style={styles.gpsBanner}
          >
            <View style={styles.gpsIconCircle}>
              <Navigation size={18} color={Colors.primary} />
            </View>
            <View style={styles.gpsTextContainer}>
              <Text style={styles.gpsTitle}>Use Current Location (GPS)</Text>
              <Text style={styles.gpsSubtitle}>Auto-detects closest city & markets</Text>
            </View>
          </TouchableOpacity>

          {/* Search city */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search city name (e.g. Rohtak, Jaipur)..."
              placeholderTextColor={Colors.textMuted}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          {/* Cities List */}
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const isSelected = item.id === currentCity.id;
              return (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => handleSelect(item)}
                  style={[styles.cityRow, isSelected && styles.cityRowSelected]}
                >
                  <View>
                    <Text style={[styles.cityName, isSelected && styles.cityNameSelected]}>
                      {item.name}
                    </Text>
                    <Text style={styles.stateName}>{item.state}</Text>
                    <Text style={styles.marketsText}>
                      Markets: {item.popularMarkets.slice(0, 3).join(', ')}...
                    </Text>
                  </View>
                  {isSelected ? <Check size={20} color={Colors.primary} /> : null}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.overlay,
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    maxHeight: '80%',
    ...Shadows.floating,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginLeft: 8,
  },
  closeBtn: {
    padding: 6,
  },
  gpsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  gpsIconCircle: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  gpsTextContainer: {
    flex: 1,
  },
  gpsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  gpsSubtitle: {
    fontSize: 12,
    color: Colors.primary,
  },
  searchContainer: {
    marginBottom: Spacing.md,
  },
  searchInput: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  cityRowSelected: {
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  cityNameSelected: {
    color: Colors.primary,
    fontWeight: '700',
  },
  stateName: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  marketsText: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
