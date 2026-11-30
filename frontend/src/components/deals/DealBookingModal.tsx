import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { useDealStore } from '../../store/dealStore';
import { useAuthStore } from '../../store/authStore';
import { X, CheckCircle2, Truck, ShoppingBag, MapPin, Store } from 'lucide-react-native';

export const DealBookingModal: React.FC = () => {
  const { selectedDealForBooking, isBookingModalOpen, closeBookingModal, createBooking } =
    useDealStore();
  const { isLoggedIn, user, openOtpModal } = useAuthStore();

  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [phone, _setPhone] = useState(user?.phone || '');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [name, _setName] = useState(user?.fullName || '');
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  if (!isBookingModalOpen || !selectedDealForBooking) return null;

  const deal = selectedDealForBooking;
  const deliveryCharge = deliveryType === 'delivery' ? 30 : 0;
  const totalAmount = deal.discountedPrice + deliveryCharge;

  const handleConfirm = () => {
    if (!isLoggedIn) {
      openOtpModal('confirm your deal booking');
      return;
    }

    const b = createBooking(
      deal,
      name || user?.fullName || 'Valued Shopper',
      phone || user?.phone || '98XXXXXXXX',
      deliveryType,
      deliveryType === 'delivery' ? address : undefined
    );
    setBookingRef(b.id);
    setIsSuccess(true);
  };

  const handleModalClose = () => {
    setIsSuccess(false);
    setBookingRef('');
    closeBookingModal();
  };

  return (
    <Modal visible={isBookingModalOpen} transparent animationType="slide">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <TouchableOpacity activeOpacity={1} onPress={handleModalClose} style={styles.backdrop} />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {isSuccess ? 'Booking Confirmed!' : 'Book Deal Offer'}
            </Text>
            <TouchableOpacity onPress={handleModalClose} style={styles.closeBtn}>
              <X size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {isSuccess ? (
            <View style={styles.successContainer}>
              <CheckCircle2 size={56} color={Colors.success} />
              <Text style={styles.successTitle}>Item Booked Successfully!</Text>
              <Text style={styles.successSubtitle}>
                Booking ID: {bookingRef.toUpperCase()}
              </Text>

              <View style={styles.successCard}>
                <Text style={styles.successItemTitle}>{deal.title}</Text>
                <Text style={styles.successStore}>
                  Shop: {deal.storeName} ({deal.marketName})
                </Text>
                <Text style={styles.successMode}>
                  Mode:{' '}
                  {deliveryType === 'delivery'
                    ? `Home Delivery to ${address || 'your address'}`
                    : 'Self-Pickup from Store'}
                </Text>
                <Text style={styles.successTotal}>
                  Total Payable at {deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}: ₹{totalAmount}
                </Text>
              </View>

              <Text style={styles.instructionsText}>
                Shopkeeper ko notification bhej diya gaya hai. Aap store se direct connect kar sakte hain.
              </Text>

              <Button
                title="Done"
                onPress={handleModalClose}
                size="lg"
                style={{ width: '100%', marginTop: Spacing.lg }}
              />
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Deal Item Preview */}
              <View style={styles.dealPreview}>
                <View style={styles.dealInfo}>
                  <Text style={styles.dealTitle} numberOfLines={2}>
                    {deal.title}
                  </Text>
                  <View style={styles.storeTag}>
                    <Store size={12} color={Colors.textSecondary} />
                    <Text style={styles.storeText}>{deal.storeName}</Text>
                  </View>
                  <View style={styles.priceRow}>
                    <Text style={styles.dealPrice}>₹{deal.discountedPrice}</Text>
                    <Text style={styles.origPrice}>₹{deal.originalPrice}</Text>
                    <Badge label={`${deal.discountPercent}% OFF`} variant="accent" />
                  </View>
                </View>
              </View>

              {/* Delivery Type Option Selector */}
              <Text style={styles.sectionTitle}>Choose Fulfillment Option</Text>
              <View style={styles.fulfillmentRow}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setDeliveryType('pickup')}
                  style={[
                    styles.fulfillmentCard,
                    deliveryType === 'pickup' && styles.fulfillmentCardActive,
                  ]}
                >
                  <ShoppingBag
                    size={22}
                    color={deliveryType === 'pickup' ? Colors.primary : Colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.fulfillmentTitle,
                      deliveryType === 'pickup' && styles.fulfillmentTitleActive,
                    ]}
                  >
                    Self-Pickup
                  </Text>
                  <Text style={styles.fulfillmentSub}>Free • Collect at Store</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setDeliveryType('delivery')}
                  style={[
                    styles.fulfillmentCard,
                    deliveryType === 'delivery' && styles.fulfillmentCardActive,
                  ]}
                >
                  <Truck
                    size={22}
                    color={deliveryType === 'delivery' ? Colors.primary : Colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.fulfillmentTitle,
                      deliveryType === 'delivery' && styles.fulfillmentTitleActive,
                    ]}
                  >
                    Home Delivery
                  </Text>
                  <Text style={styles.fulfillmentSub}>+₹30 • In {deal.distanceKm} km</Text>
                </TouchableOpacity>
              </View>

              {/* Delivery Address Input if Delivery chosen */}
              {deliveryType === 'delivery' ? (
                <View style={styles.addressBox}>
                  <Text style={styles.label}>Delivery Address in City</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="House/Shop No, Street, Landmark, Area..."
                    placeholderTextColor={Colors.textMuted}
                    value={address}
                    onChangeText={setAddress}
                  />
                </View>
              ) : (
                <View style={styles.pickupInfoBox}>
                  <MapPin size={16} color={Colors.textSecondary} />
                  <Text style={styles.pickupInfoText}>
                    Store location: {deal.marketName} ({deal.distanceKm} km away). Pickup window: Within 24 hours.
                  </Text>
                </View>
              )}

              {/* Pricing Breakdown */}
              <View style={styles.billBox}>
                <View style={styles.billRow}>
                  <Text style={styles.billLabel}>Offer Item Price</Text>
                  <Text style={styles.billVal}>₹{deal.discountedPrice}</Text>
                </View>
                <View style={styles.billRow}>
                  <Text style={styles.billLabel}>Delivery Charges</Text>
                  <Text style={styles.billVal}>
                    {deliveryType === 'delivery' ? '₹30' : 'FREE'}
                  </Text>
                </View>
                <View style={[styles.billRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total Payable Amount</Text>
                  <Text style={styles.totalVal}>₹{totalAmount}</Text>
                </View>
              </View>

              {!isLoggedIn ? (
                <View style={styles.loginHint}>
                  <Text style={styles.loginHintText}>
                    💡 You are browsing as Guest. Tapping below will verify your mobile via 1-time OTP.
                  </Text>
                </View>
              ) : null}

              <Button
                title={isLoggedIn ? 'Confirm Booking' : 'Verify Mobile & Book'}
                onPress={handleConfirm}
                variant="accent"
                size="lg"
                style={{ marginTop: Spacing.md, marginBottom: Spacing.xl }}
              />
            </ScrollView>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.overlay,
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    maxHeight: '88%',
    ...Shadows.floating,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  closeBtn: {
    padding: 6,
  },
  dealPreview: {
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dealInfo: {},
  dealTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  storeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  storeText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  dealPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  origPrice: {
    fontSize: 13,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
    marginHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
  },
  fulfillmentRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  fulfillmentCard: {
    flex: 1,
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    alignItems: 'center',
  },
  fulfillmentCardActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  fulfillmentTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 6,
  },
  fulfillmentTitleActive: {
    color: Colors.primary,
  },
  fulfillmentSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  addressBox: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  pickupInfoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceSubtle,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  pickupInfoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 8,
    lineHeight: 16,
  },
  billBox: {
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  billLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  billVal: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 8,
    marginTop: 4,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  loginHint: {
    backgroundColor: Colors.warningLight,
    padding: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  loginHintText: {
    fontSize: 11,
    color: Colors.warning,
    fontWeight: '600',
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: Spacing.md,
  },
  successSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 4,
  },
  successCard: {
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '100%',
    marginTop: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  successItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  successStore: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  successMode: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  successTotal: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.success,
    marginTop: 8,
  },
  instructionsText: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.lg,
    lineHeight: 18,
  },
});
