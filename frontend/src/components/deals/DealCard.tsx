import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Deal } from '../../types';
import { Clock, MapPin, Truck, Store as StoreIcon } from 'lucide-react-native';

interface DealCardProps {
  deal: Deal;
  onBookPress: (deal: Deal) => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, onBookPress }) => {
  return (
    <Card style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: deal.imageUrl }} style={styles.image} resizeMode="cover" />

        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{deal.discountPercent}% OFF</Text>
        </View>

        <View style={styles.countdownBadge}>
          <Clock size={11} color="#FFF" />
          <Text style={styles.countdownText}>
            {deal.expiresInHours < 24
              ? `${deal.expiresInHours}h left`
              : `${Math.round(deal.expiresInHours / 24)} days left`}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Category & distance */}
        <View style={styles.metaRow}>
          <Text style={styles.categoryText}>{deal.category}</Text>
          <View style={styles.distanceBox}>
            <MapPin size={11} color={Colors.textSecondary} />
            <Text style={styles.distanceText}>{deal.distanceKm} km</Text>
          </View>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {deal.title}
        </Text>

        {/* Store Name */}
        <View style={styles.storeRow}>
          <StoreIcon size={12} color={Colors.primary} />
          <Text style={styles.storeName} numberOfLines={1}>
            {deal.storeName}
          </Text>
        </View>

        {/* Pricing & Savings */}
        <View style={styles.pricingRow}>
          <View>
            <View style={styles.priceRow}>
              <Text style={styles.dealPrice}>₹{deal.discountedPrice}</Text>
              <Text style={styles.originalPrice}>₹{deal.originalPrice}</Text>
            </View>
            <Text style={styles.savingsText}>
              Save ₹{deal.originalPrice - deal.discountedPrice}
            </Text>
          </View>

          {/* Booking CTA Button */}
          <Button
            title="Book Deal"
            variant="accent"
            size="sm"
            onPress={() => onBookPress(deal)}
          />
        </View>

        {/* Delivery / Pickup options tags */}
        <View style={styles.optionsRow}>
          {deal.isPickupAvailable ? (
            <Badge label="Self-Pickup" variant="neutral" style={styles.optionBadge} />
          ) : null}
          {deal.isDeliveryAvailable ? (
            <Badge
              label="Home Delivery"
              variant="success"
              icon={<Truck size={10} color={Colors.success} />}
              style={styles.optionBadge}
            />
          ) : null}
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 0,
    marginBottom: Spacing.md,
  },
  imageContainer: {
    height: 150,
    width: '100%',
    position: 'relative',
    backgroundColor: Colors.surfaceSubtle,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.md,
    ...Shadows.subtle,
  },
  discountText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  countdownBadge: {
    position: 'absolute',
    bottom: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  countdownText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },
  content: {
    padding: Spacing.lg,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
  },
  distanceBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distanceText: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginLeft: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    lineHeight: 20,
    marginBottom: 6,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  storeName: {
    fontSize: 12,
    color: Colors.primaryDark,
    fontWeight: '600',
    marginLeft: 4,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  dealPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  originalPrice: {
    fontSize: 13,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
    marginLeft: 6,
  },
  savingsText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.success,
    marginTop: 2,
  },
  optionsRow: {
    flexDirection: 'row',
    marginTop: Spacing.sm,
    gap: 6,
  },
  optionBadge: {
    paddingVertical: 2,
  },
});
