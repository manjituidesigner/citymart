import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../../constants/theme';
import { Card } from '../common/Card';
import { useBusinessStore } from '../../store/businessStore';
import { Truck } from 'lucide-react-native';

const DISTANCE_OPTIONS = [2, 3, 5, 8, 10, 15];

export const DeliverySettingsCard: React.FC = () => {
  const {
    isDeliveryEnabled,
    maxDeliveryRadiusKm,
    deliveryFee,
    freeDeliveryThreshold,
    toggleDelivery,
    setDeliveryRadius,
  } = useBusinessStore();

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconCircle}>
          <Truck size={18} color={isDeliveryEnabled ? Colors.success : Colors.textMuted} />
        </View>
        <View style={styles.titleCol}>
          <Text style={styles.title}>Home Delivery Service</Text>
          <Text style={styles.subtitle}>
            {isDeliveryEnabled
              ? 'Customers within radius can order delivery'
              : 'Delivery disabled (Self-pickup only)'}
          </Text>
        </View>
        <Switch
          value={isDeliveryEnabled}
          onValueChange={toggleDelivery}
          trackColor={{ false: Colors.border, true: Colors.success }}
        />
      </View>

      {isDeliveryEnabled ? (
        <View style={styles.settingsBody}>
          <Text style={styles.sectionLabel}>Maximum Delivery Radius</Text>
          <View style={styles.distancePillsRow}>
            {DISTANCE_OPTIONS.map((dist) => {
              const isSelected = maxDeliveryRadiusKm === dist;
              return (
                <TouchableOpacity
                  key={dist}
                  activeOpacity={0.8}
                  onPress={() => setDeliveryRadius(dist)}
                  style={[styles.distPill, isSelected && styles.distPillActive]}
                >
                  <Text style={[styles.distPillText, isSelected && styles.distPillTextActive]}>
                    {dist} km
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.ruleSummaryRow}>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleVal}>₹{deliveryFee}</Text>
              <Text style={styles.ruleLabel}>Standard Delivery Fee</Text>
            </View>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleVal}>₹{freeDeliveryThreshold}+</Text>
              <Text style={styles.ruleLabel}>Free Delivery On Orders</Text>
            </View>
          </View>
        </View>
      ) : null}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surfaceSubtle,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  titleCol: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  settingsBody: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  distancePillsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: Spacing.md,
  },
  distPill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceSubtle,
  },
  distPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  distPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  distPillTextActive: {
    color: '#FFF',
  },
  ruleSummaryRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  ruleItem: {
    flex: 1,
  },
  ruleVal: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
  },
  ruleLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
