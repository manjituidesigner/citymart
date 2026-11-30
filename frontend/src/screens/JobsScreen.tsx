import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants/theme';
import { JobCard } from '../components/jobs/JobCard';
import { JobApplyModal } from '../components/jobs/JobApplyModal';
import { JOBS } from '../data/mockData';
import { JobPost } from '../types';
import { useLocationStore } from '../store/locationStore';
import { Briefcase, Info } from 'lucide-react-native';

const ROLE_FILTERS = [
  'All',
  'salesman',
  'helper',
  'cleaner',
  'delivery_boy',
];

export const JobsScreen: React.FC = () => {
  const { currentCity } = useLocationStore();
  const [selectedRole, setSelectedRole] = useState('All');
  const [activeJobForApply, setActiveJobForApply] = useState<JobPost | null>(null);

  const filteredJobs = JOBS.filter((j) => {
    if (selectedRole === 'All') return true;
    return j.roleCategory === selectedRole;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconCircle}>
            <Briefcase size={18} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Market Jobs & Staff Needs</Text>
            <Text style={styles.headerSub}>
              Direct hiring by shopkeepers in {currentCity.name}
            </Text>
          </View>
        </View>
      </View>

      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Info Notice */}
            <View style={styles.noticeBox}>
              <Info size={16} color={Colors.primary} />
              <Text style={styles.noticeText}>
                Zero commission • Shopkeeper se direct salary & timing baat karein.
              </Text>
            </View>

            {/* Role Filter Pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterScroll}
            >
              {ROLE_FILTERS.map((r) => {
                const isSelected = selectedRole === r;
                return (
                  <TouchableOpacity
                    key={r}
                    activeOpacity={0.8}
                    onPress={() => setSelectedRole(r)}
                    style={[styles.rolePill, isSelected && styles.rolePillActive]}
                  >
                    <Text style={[styles.rolePillText, isSelected && styles.rolePillTextActive]}>
                      {r === 'All' ? 'All Market Roles' : r.toUpperCase().replace('_', ' ')}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={styles.sectionTitle}>
              Available Openings ({filteredJobs.length})
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <JobCard job={item} onApplyPress={(job) => setActiveJobForApply(job)} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No Openings in this Category</Text>
            <Text style={styles.emptySub}>
              Check back soon or select &quot;All Market Roles&quot; to view other openings.
            </Text>
          </View>
        }
      />

      {/* Quick Apply Modal */}
      <JobApplyModal
        job={activeJobForApply}
        visible={activeJobForApply !== null}
        onClose={() => setActiveJobForApply(null)}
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
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 100,
  },
  noticeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
    gap: 8,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
  filterScroll: {
    paddingVertical: Spacing.sm,
    gap: 8,
  },
  rolePill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rolePillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  rolePillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  rolePillTextActive: {
    color: '#FFF',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginVertical: Spacing.sm,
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
