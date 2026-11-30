import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { useBusinessStore } from '../../store/businessStore';
import { AlertTriangle, ChevronRight, CheckCircle2 } from 'lucide-react-native';

export const ProfileCompletionBanner: React.FC = () => {
  const { profileCompletion, daysRemainingBeforeDelete, completeProfileStep } = useBusinessStore();

  if (profileCompletion >= 100) {
    return (
      <View style={[styles.container, styles.completeContainer]}>
        <CheckCircle2 size={18} color={Colors.success} />
        <Text style={styles.completeText}>
          Store Profile 100% Completed & Verified in City!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.iconCircle}>
          <AlertTriangle size={16} color={Colors.warning} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            Store Profile: {profileCompletion}% Complete
          </Text>
          <Text style={styles.warningSubtitle}>
            ⚠️ {daysRemainingBeforeDelete} days remaining to complete or listing will be deleted.
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${profileCompletion}%` }]} />
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={completeProfileStep}
        style={styles.actionBtn}
      >
        <Text style={styles.actionBtnText}>
          Add Photos & Complete ({100 - profileCompletion}% pending)
        </Text>
        <ChevronRight size={15} color={Colors.primary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1.5,
    borderColor: '#FDE68A',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.subtle,
  },
  completeContainer: {
    backgroundColor: Colors.successLight,
    borderColor: '#A7F3D0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  completeText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.success,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E',
  },
  warningSubtitle: {
    fontSize: 12,
    color: '#B45309',
    marginTop: 2,
    fontWeight: '500',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#FDE68A',
    borderRadius: BorderRadius.full,
    marginVertical: Spacing.sm,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.warning,
    borderRadius: BorderRadius.full,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FEF3C7',
    paddingVertical: 8,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginTop: 4,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
  },
});
