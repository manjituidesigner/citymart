import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../../constants/theme';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { PhonebookEntry } from '../../types';
import { Phone, MessageSquare, MapPin, CheckCircle, Award } from 'lucide-react-native';

interface PhonebookCardProps {
  entry: PhonebookEntry;
}

export const PhonebookCard: React.FC<PhonebookCardProps> = ({ entry }) => {
  const handleCall = () => {
    Linking.openURL(`tel:${entry.phoneNumber}`);
  };

  const handleWhatsApp = () => {
    if (entry.whatsappNumber) {
      Linking.openURL(`https://wa.me/91${entry.whatsappNumber}`);
    }
  };

  const getCategoryVariant = () => {
    switch (entry.category) {
      case 'doctor':
        return 'primary';
      case 'emergency':
        return 'accent';
      case 'electrician':
        return 'warning';
      case 'plumber':
        return 'info';
      default:
        return 'neutral';
    }
  };

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <Badge
          label={entry.category.toUpperCase()}
          variant={getCategoryVariant() as any}
        />
        {entry.isVerified ? (
          <View style={styles.verifiedBadge}>
            <CheckCircle size={12} color={Colors.success} />
            <Text style={styles.verifiedText}>City Verified</Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.serviceName}>{entry.serviceName}</Text>
      <Text style={styles.contactPerson}>Contact: {entry.contactPerson}</Text>

      {entry.experienceYears ? (
        <View style={styles.expRow}>
          <Award size={13} color={Colors.textSecondary} />
          <Text style={styles.expText}>{entry.experienceYears} Years Experience in City</Text>
        </View>
      ) : null}

      <View style={styles.addressRow}>
        <MapPin size={13} color={Colors.textMuted} />
        <Text style={styles.addressText} numberOfLines={2}>
          {entry.address}
        </Text>
      </View>

      {/* 1-Tap Connect Actions */}
      <View style={styles.actionRow}>
        <TouchableOpacity onPress={handleCall} style={styles.callBtn}>
          <Phone size={16} color="#FFF" />
          <Text style={styles.callBtnText}>Call {entry.phoneNumber}</Text>
        </TouchableOpacity>

        {entry.whatsappNumber ? (
          <TouchableOpacity onPress={handleWhatsApp} style={styles.waBtn}>
            <MessageSquare size={16} color={Colors.success} />
          </TouchableOpacity>
        ) : null}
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
    marginBottom: Spacing.xs,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.md,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.success,
    marginLeft: 3,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 4,
  },
  contactPerson: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  expRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  expText: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginLeft: 4,
    fontWeight: '500',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
    marginBottom: Spacing.md,
  },
  addressText: {
    fontSize: 12,
    color: Colors.textMuted,
    marginLeft: 4,
    flex: 1,
    lineHeight: 16,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 9,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  callBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFF',
    marginLeft: 6,
  },
  waBtn: {
    width: 42,
    height: 40,
    backgroundColor: Colors.successLight,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
