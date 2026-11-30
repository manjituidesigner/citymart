import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants/theme';
import { PhonebookCard } from '../components/phonebook/PhonebookCard';
import { SearchBar } from '../components/home/SearchBar';
import { PHONEBOOK } from '../data/mockData';
import { useLocationStore } from '../store/locationStore';
import { BookOpen, Plus, ShieldCheck } from 'lucide-react-native';

const DIRECTORY_CATEGORIES = [
  'All',
  'doctor',
  'emergency',
  'electrician',
  'plumber',
  'mechanic',
];

export const PhonebookScreen: React.FC = () => {
  const { currentCity } = useLocationStore();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  const filteredEntries = PHONEBOOK.filter((entry) => {
    if (selectedCat !== 'All' && entry.category !== selectedCat) return false;
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      const matchName = entry.serviceName.toLowerCase().includes(q);
      const matchPerson = entry.contactPerson.toLowerCase().includes(q);
      const matchCategory = entry.category.toLowerCase().includes(q);
      return matchName || matchPerson || matchCategory;
    }
    return true;
  });

  const handleAddListing = () => {
    Alert.alert(
      'Free Business / Skill Listing',
      'Apna naam, kaam (Doctor, Electrician, Plumber, Shop) aur phone number enter karein. CityMart par listing bilkul 100% FREE hai!',
      [{ text: 'Understood' }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconCircle}>
            <BookOpen size={18} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>{currentCity.name} Phonebook</Text>
            <Text style={styles.headerSub}>Free Yellow Pages & Essential Directory</Text>
          </View>
        </View>

        <TouchableOpacity onPress={handleAddListing} style={styles.addBtn}>
          <Plus size={15} color="#FFF" />
          <Text style={styles.addBtnText}>Add Free</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredEntries}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Search */}
            <View style={styles.searchWrapper}>
              <SearchBar
                value={search}
                onChangeText={(val) => setSearch(val)}
                placeholder="Search Doctor, Electrician, Plumber, Ambulance..."
              />
            </View>

            {/* Category pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterScroll}
            >
              {DIRECTORY_CATEGORIES.map((cat) => {
                const isSelected = selectedCat === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    activeOpacity={0.8}
                    onPress={() => setSelectedCat(cat)}
                    style={[styles.catPill, isSelected && styles.catPillActive]}
                  >
                    <Text style={[styles.catPillText, isSelected && styles.catPillTextActive]}>
                      {cat === 'All' ? 'All Services' : cat.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={styles.communityBanner}>
              <ShieldCheck size={16} color={Colors.success} />
              <Text style={styles.communityText}>
                Har citizen & skillman ke liye free listing. Direct contact without middlemen.
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => <PhonebookCard entry={item} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No Numbers Found</Text>
            <Text style={styles.emptySub}>
              Try searching with another keyword or add a new listing.
            </Text>
          </View>
        }
      />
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primaryLight,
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
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  addBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFF',
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 100,
  },
  searchWrapper: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  filterScroll: {
    paddingVertical: Spacing.sm,
    gap: 8,
  },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  catPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  catPillTextActive: {
    color: '#FFF',
  },
  communityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successLight,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginVertical: Spacing.sm,
    gap: 8,
  },
  communityText: {
    flex: 1,
    fontSize: 11,
    fontWeight: '600',
    color: Colors.success,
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
