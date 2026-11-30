import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Colors, BorderRadius, Spacing } from '../../constants/theme';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Store } from '../../types';
import { MapPin, Star, Phone, MessageSquare, Truck, Sparkles } from 'lucide-react-native';

interface StoreCardProps {
  store: Store;
  onPress?: () => void;
  onDealPress?: () => void;
}

export const StoreCard: React.FC<StoreCardProps> = ({ store, onPress, onDealPress }) => {
  const getStoreTypeLabel = () => {
    switch (store.storeType) {
      case 'dmart':
        return 'DMart Superstore';
      case 'reliance_smart':
        return 'Reliance Smart';
      case 'big_bazaar':
        return 'Big Bazaar';
      case 'easy_day':
        return 'Easyday Club';
      case 'boutique':
        return 'Fashion Boutique';
      case 'showroom':
        return 'Showroom';
      default:
        return 'Local Market Store';
    }
  };

  const handleCall = () => {
    Linking.openURL(`tel:${store.contactPhone}`);
  };

  const handleWhatsApp = () => {
    Linking.openURL(`https://wa.me/91${store.whatsappNumber}`);
  };

  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: store.imageUrl }} style={styles.image} resizeMode="cover" />
        <View style={styles.topBadgesRow}>
          <Badge
            label={getStoreTypeLabel()}
            variant={['dmart', 'reliance_smart', 'easy_day'].includes(store.storeType) ? 'primary' : 'neutral'}
          />
          {store.isSponsored ? (
            <Badge
              label="Promoted"
              variant="accent"
              icon={<Sparkles size={11} color={Colors.accent} />}
            />
          ) : null}
        </View>

        {store.todayDealsCount > 0 ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onDealPress}
            style={styles.dealsFloatingBadge}
          >
            <Text style={styles.dealsFloatingText}>
              🔥 {store.todayDealsCount} Special Deals Live
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.storeName} numberOfLines={1}>
            {store.name}
          </Text>
          <View style={styles.ratingBox}>
            <Star size={12} color="#EAB308" fill="#EAB308" />
            <Text style={styles.ratingText}>{store.rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.categoryText}>{store.category}</Text>

        <View style={styles.locationRow}>
          <MapPin size={13} color={Colors.textSecondary} />
          <Text style={styles.locationText} numberOfLines={1}>
            {store.marketName} • {store.distanceKm} km away
          </Text>
        </View>

        {/* Popular products tags */}
        {store.popularProducts && store.popularProducts.length > 0 ? (
          <View style={styles.productsRow}>
            {store.popularProducts.slice(0, 3).map((prod, idx) => (
              <View key={idx} style={styles.productPill}>
                <Text style={styles.productPillText} numberOfLines={1}>
                  {prod}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Delivery & Actions Footer */}
        <View style={styles.footerRow}>
          <View style={styles.deliveryStatus}>
            <Truck
              size={14}
              color={store.isDeliveryEnabled ? Colors.success : Colors.textMuted}
            />
            <Text
              style={[
                styles.deliveryText,
                { color: store.isDeliveryEnabled ? Colors.success : Colors.textMuted },
              ]}
            >
              {store.isDeliveryEnabled
                ? `Delivery within ${store.maxDeliveryRadiusKm} km`
                : 'Self-Pickup Only'}
            </Text>
          </View>

          <View style={styles.actionBtns}>
            <TouchableOpacity onPress={handleCall} style={styles.contactBtn}>
              <Phone size={15} color={Colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleWhatsApp}
              style={[styles.contactBtn, styles.whatsappBtn]}
            >
              <MessageSquare size={15} color={Colors.success} />
            </TouchableOpacity>
          </View>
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
    height: 140,
    width: '100%',
    position: 'relative',
    backgroundColor: Colors.surfaceSubtle,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topBadgesRow: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    right: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dealsFloatingBadge: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  dealsFloatingText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  content: {
    padding: Spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storeName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.2,
    marginRight: Spacing.sm,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF9C3',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.md,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#854D0E',
    marginLeft: 3,
  },
  categoryText: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  locationText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  productsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.sm,
    gap: 6,
  },
  productPill: {
    backgroundColor: Colors.surfaceSubtle,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  productPillText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  deliveryStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deliveryText: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },
  actionBtns: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  contactBtn: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  whatsappBtn: {
    backgroundColor: Colors.successLight,
  },
});
