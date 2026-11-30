import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants/theme';
import { DealCard } from '../components/deals/DealCard';
import { DealBookingModal } from '../components/deals/DealBookingModal';
import { SegmentedControl } from '../components/common/SegmentedControl';
import { SearchBar } from '../components/home/SearchBar';
import { useDealStore } from '../store/dealStore';
import { useLocationStore } from '../store/locationStore';
import { Tag, Sparkles } from 'lucide-react-native';
import { DealType, Deal } from '../types';

export const DealsScreen: React.FC = () => {
  const { activeDealTab, setActiveDealTab, openBookingModal, getFilteredDeals } = useDealStore();
  const { currentCity } = useLocationStore();
  const [dealSearch, setDealSearch] = useState('');

  const dealTabs = [
    { key: 'today_deal', label: "Today's Deals", badge: '3' },
    { key: 'weekly_sale', label: 'Weekly Sales', badge: '2' },
  ];

  const filteredDeals = getFilteredDeals(dealSearch);

  const handleBook = (deal: Deal) => {
    openBookingModal(deal);
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconCircle}>
            <Tag size={18} color={Colors.accent} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Deals & Special Sales</Text>
            <Text style={styles.headerSub}>Active in {currentCity.name} local stores</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={filteredDeals}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Search */}
            <View style={styles.searchWrapper}>
              <SearchBar
                value={dealSearch}
                onChangeText={setDealSearch}
                placeholder="Search deals (e.g. Atta, Oil, Shirts)..."
              />
            </View>

            {/* Tab switch */}
            <View style={styles.tabWrapper}>
              <SegmentedControl
                options={dealTabs}
                selectedKey={activeDealTab}
                onSelect={(k) => setActiveDealTab(k as DealType)}
              />
            </View>

            {/* Info Callout */}
            <View style={styles.infoBanner}>
              <Sparkles size={15} color={Colors.accent} />
              <Text style={styles.infoText}>
                {activeDealTab === 'today_deal'
                  ? '⚡ 24-Hour Flash Deals: Book now for self-pickup or doorstep delivery!'
                  : '🏷️ Weekly Specials: Exclusive savings run by neighborhood retailers.'}
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => <DealCard deal={item} onBookPress={handleBook} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No Active Deals</Text>
            <Text style={styles.emptySub}>
              No deals match your search. Check other tabs or switch cities!
            </Text>
          </View>
        }
      />

      {/* Booking Modal */}
      <DealBookingModal />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  headerSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 100,
  },
  searchWrapper: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  tabWrapper: {
    marginVertical: Spacing.sm,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accentLight,
    padding: Spacing.sm + 2,
    borderRadius: BorderRadius.lg,
    marginVertical: Spacing.sm,
    gap: 6,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.accent,
    fontWeight: '600',
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  emptySub: {
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
});
