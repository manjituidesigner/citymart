import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { Card } from '../common/Card';
import { useBusinessStore } from '../../store/businessStore';
import { Eye, PhoneCall, ShoppingBag, TrendingUp, Sparkles, ChevronRight } from 'lucide-react-native';

export const AnalyticsCard: React.FC = () => {
  const { analytics } = useBusinessStore();

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Store Growth & Analytics</Text>
          <Text style={styles.subtitle}>Traffic and earnings via CityMart App</Text>
        </View>
        <View style={styles.growthBadge}>
          <TrendingUp size={13} color={Colors.success} />
          <Text style={styles.growthText}>+38% this month</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <View style={styles.statBox}>
          <Eye size={18} color={Colors.primary} />
          <Text style={styles.statVal}>{analytics.viewsThisMonth.toLocaleString('en-IN')}</Text>
          <Text style={styles.statLabel}>Store Visits</Text>
        </View>

        <View style={styles.statBox}>
          <PhoneCall size={18} color={Colors.info} />
          <Text style={styles.statVal}>{analytics.callsReceived}</Text>
          <Text style={styles.statLabel}>Direct Calls</Text>
        </View>

        <View style={styles.statBox}>
          <ShoppingBag size={18} color={Colors.warning} />
          <Text style={styles.statVal}>{analytics.dealsBooked}</Text>
          <Text style={styles.statLabel}>Deals Booked</Text>
        </View>

        <View style={styles.statBox}>
          <TrendingUp size={18} color={Colors.success} />
          <Text style={[styles.statVal, { color: Colors.success }]}>
            ₹{analytics.appGeneratedRevenue.toLocaleString('en-IN')}
          </Text>
          <Text style={styles.statLabel}>Net Revenue</Text>
        </View>
      </View>

      {/* Monetization / Paid Top 10 Boost Promo */}
      <TouchableOpacity activeOpacity={0.85} style={styles.boostBanner}>
        <View style={styles.boostLeft}>
          <Sparkles size={16} color="#FFF" />
          <View style={styles.boostTextCol}>
            <Text style={styles.boostTitle}>Get Featured in City Top 10</Text>
            <Text style={styles.boostSub}>Get 5x more footfall and deal orders</Text>
          </View>
        </View>
        <ChevronRight size={18} color="#FFF" />
      </TouchableOpacity>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  growthText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.success,
    marginLeft: 3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statVal: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 6,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  boostBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.subtle,
  },
  boostLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  boostTextCol: {
    marginLeft: Spacing.sm,
  },
  boostTitle: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  boostSub: {
    color: '#E0E7FF',
    fontSize: 11,
    marginTop: 1,
  },
});
