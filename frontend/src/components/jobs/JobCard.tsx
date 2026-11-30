import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../../constants/theme';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { JobPost } from '../../types';
import { Briefcase, Clock, Calendar, MapPin, Phone, Store } from 'lucide-react-native';

interface JobCardProps {
  job: JobPost;
  onApplyPress: (job: JobPost) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onApplyPress }) => {
  const handleCall = () => {
    Linking.openURL(`tel:${job.contactPhone}`);
  };

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <Badge
          label={job.roleCategory.toUpperCase().replace('_', ' ')}
          variant="primary"
        />
        <Text style={styles.postedDate}>{job.postedDate}</Text>
      </View>

      <Text style={styles.title}>{job.title}</Text>

      {/* Store and Market */}
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Store size={13} color={Colors.textSecondary} />
          <Text style={styles.metaText}>{job.storeName}</Text>
        </View>
        <View style={styles.metaItem}>
          <MapPin size={13} color={Colors.textSecondary} />
          <Text style={styles.metaText}>{job.marketName}</Text>
        </View>
      </View>

      {/* Salary & Payout Date Highlighting */}
      <View style={styles.salaryCard}>
        <View>
          <Text style={styles.salaryLabel}>Monthly Salary</Text>
          <Text style={styles.salaryValue}>₹{job.salaryMonthly.toLocaleString('en-IN')}</Text>
        </View>
        <View style={styles.payoutBadge}>
          <Calendar size={13} color={Colors.info} />
          <Text style={styles.payoutText}>Date: {job.salaryPayoutDate}</Text>
        </View>
      </View>

      {/* Duties and Requirements */}
      <View style={styles.detailsBox}>
        <View style={styles.detailRow}>
          <Clock size={13} color={Colors.textMuted} />
          <Text style={styles.detailText}>Hours: {job.dutyHours}</Text>
        </View>
        <View style={styles.detailRow}>
          <Briefcase size={13} color={Colors.textMuted} />
          <Text style={styles.detailText}>Required: {job.qualification}</Text>
        </View>
      </View>

      {/* Action CTA */}
      <View style={styles.actionRow}>
        <TouchableOpacity onPress={handleCall} style={styles.callBtn}>
          <Phone size={16} color={Colors.primary} />
          <Text style={styles.callBtnText}>Call Shop</Text>
        </TouchableOpacity>

        <Button
          title="Quick Apply"
          size="sm"
          onPress={() => onApplyPress(job)}
          style={styles.applyBtn}
        />
      </View>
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
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  postedDate: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 4,
    fontWeight: '500',
  },
  salaryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surfaceSubtle,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  salaryLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  salaryValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: 2,
  },
  payoutBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.infoLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.md,
  },
  payoutText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.info,
    marginLeft: 4,
  },
  detailsBox: {
    marginBottom: Spacing.md,
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 6,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
    paddingVertical: 9,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    flex: 1,
  },
  callBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
    marginLeft: 6,
  },
  applyBtn: {
    flex: 1.5,
  },
});
