import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants/theme';
import { SearchBar } from '../components/home/SearchBar';
import { StoreCard } from '../components/home/StoreCard';
import { CitySelectorModal } from '../components/home/CitySelectorModal';
import { SegmentedControl } from '../components/common/SegmentedControl';
import { useLocationStore } from '../store/locationStore';
import { useAuthStore } from '../store/authStore';
import { MapPin, ChevronDown, Sparkles, Store as StoreIcon } from 'lucide-react-native';


interface HomeScreenProps {
  onNavigateToDeals: () => void;
  onNavigateToBusiness: () => void;
}

const CATEGORIES = [
  'All',
  'Grocery & Essentials',
  'Clothes & Apparel',
  'Clothes & Dress',
  'Cosmetics & Daily Care',
  'Electronics',
  'Footwear',
];

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigateToDeals, onNavigateToBusiness }) => {
  const {
    currentCity,
    searchQuery,
    selectedCategory,
    selectedStoreTypeFilter,
    deliveryOnlyFilter,
    setSearchQuery,
    setSelectedCategory,
    setStoreTypeFilter,
    setDeliveryOnlyFilter,
    openCityModal,
    getFilteredStores,
  } = useLocationStore();

  const { role } = useAuthStore();
  const filteredStores = getFilteredStores();

  const filterOptions = [
    { key: 'all', label: 'All Stores' },
    { key: 'big_stores', label: 'Big Stores (DMart)', badge: '4' },
    { key: 'local_shops', label: 'Local Shops' },
  ];

  return (
    <View style={styles.container}>
      {/* Top iOS Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={openCityModal}
          style={styles.locationSelector}
        >
          <View style={styles.pinIcon}>
            <MapPin size={16} color={Colors.primary} />
          </View>
          <View>
            <View style={styles.cityNameRow}>
              <Text style={styles.cityName}>{currentCity.name}</Text>
              <ChevronDown size={14} color={Colors.textSecondary} />
            </View>
            <Text style={styles.subCityText}>{currentCity.state} • Nearby Markets</Text>
          </View>
        </TouchableOpacity>

        {/* Persona Pill / Role indicator */}
        <View style={styles.personaBadge}>
          <Text style={styles.personaText}>
            {role.toUpperCase()}
          </Text>
        </View>
      </View>

      <FlatList
        data={filteredStores}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Search Bar */}
            <View style={styles.searchWrapper}>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search hair oil, dresses, DMart, stores..."
              />
            </View>

            {/* Category horizontal pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryScroll}
            >
              {CATEGORIES.map((cat) => {
                const isSelected =
                  cat === 'All' ? selectedCategory === null : selectedCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    activeOpacity={0.8}
                    onPress={() => setSelectedCategory(cat === 'All' ? null : cat)}
                    style={[styles.categoryPill, isSelected && styles.categoryPillActive]}
                  >
                    <Text
                      style={[styles.categoryPillText, isSelected && styles.categoryPillTextActive]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Store Type Filter: All vs Big Stores vs Local Shops */}
            <View style={styles.filterRow}>
              <SegmentedControl
                options={filterOptions}
                selectedKey={selectedStoreTypeFilter}
                onSelect={(k) => setStoreTypeFilter(k as any)}
              />
            </View>

            {/* Today's Deal Banner Callout */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={onNavigateToDeals}
              style={styles.dealsHeroCard}
            >
              <View style={styles.dealsHeroLeft}>
                <View style={styles.flameCircle}>
                  <Sparkles size={18} color="#FFF" />
                </View>
                <View>
                  <Text style={styles.dealsHeroTitle}>
                    Today&apos;s Flash Deals &amp; Weekly Sales
                  </Text>
                  <Text style={styles.dealsHeroSub}>
                    Up to 50% discount in {currentCity.name} local stores
                  </Text>
                </View>
              </View>
              <Text style={styles.dealsHeroArrow}>Explore →</Text>
            </TouchableOpacity>

            {/* List Heading & Count */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                {searchQuery
                  ? `Search Results for "${searchQuery}" (${filteredStores.length})`
                  : `Nearby Stores in ${currentCity.name} (${filteredStores.length})`}
              </Text>
              <TouchableOpacity
                onPress={() => setDeliveryOnlyFilter(!deliveryOnlyFilter)}
                style={[
                  styles.deliveryFilterBtn,
                  deliveryOnlyFilter && styles.deliveryFilterBtnActive,
                ]}
              >
                <Text
                  style={[
                    styles.deliveryFilterText,
                    deliveryOnlyFilter && styles.deliveryFilterTextActive,
                  ]}
                >
                  {deliveryOnlyFilter ? '✓ Delivery' : '+ Delivery Only'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <StoreCard
            store={item}
            onDealPress={onNavigateToDeals}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <StoreIcon size={40} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No Stores Found</Text>
            <Text style={styles.emptySub}>
              Try searching for another product, or clear your category filter.
            </Text>
          </View>
        }
      />

      {/* City Switcher Modal */}
      <CitySelectorModal />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pinIcon: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  cityNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subCityText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  personaBadge: {
    backgroundColor: Colors.surfaceSubtle,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  personaText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 100,
  },
  searchWrapper: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  categoryScroll: {
    paddingVertical: Spacing.sm,
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  categoryPillTextActive: {
    color: '#FFF',
  },
  filterRow: {
    marginVertical: Spacing.sm,
  },
  dealsHeroCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginVertical: Spacing.sm,
  },
  dealsHeroLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  flameCircle: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  dealsHeroTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFF',
  },
  dealsHeroSub: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  dealsHeroArrow: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFF',
    marginLeft: Spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: Spacing.md,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  deliveryFilterBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  deliveryFilterBtnActive: {
    backgroundColor: Colors.successLight,
    borderColor: Colors.success,
  },
  deliveryFilterText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  deliveryFilterTextActive: {
    color: Colors.success,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.md,
  },
  emptySub: {
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: Spacing.xl,
  },
});
