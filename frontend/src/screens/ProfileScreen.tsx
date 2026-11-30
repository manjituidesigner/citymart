import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../constants/theme';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useAuthStore } from '../store/authStore';
import { useDealStore } from '../store/dealStore';
import { UserRole } from '../types';
import { User, LogOut, ShoppingBag, ShieldCheck, Store, Briefcase, Truck } from 'lucide-react-native';

const ROLES: { key: UserRole; title: string; desc: string; icon: any }[] = [
  {
    key: 'guest',
    title: '1. Guest (Shopper / Citizen)',
    desc: 'Zero-friction browsing, search products & deals with NO login required.',
    icon: ShoppingBag,
  },
  {
    key: 'business',
    title: '2. Business (Local Shopkeeper)',
    desc: 'Manage store deals, staff attendance, home delivery km, and store analytics.',
    icon: Store,
  },
  {
    key: 'dealer',
    title: '3. Dealer (B2B Wholesaler)',
    desc: 'Supply bulk products & fabrics directly to city shopkeepers.',
    icon: Truck,
  },
  {
    key: 'job_seeker',
    title: '4. Job Seeker (Market Labor)',
    desc: 'Explore local helper, salesman, cleaner jobs with direct payout info.',
    icon: Briefcase,
  },
];

export const ProfileScreen: React.FC = () => {
  const { user, role, isLoggedIn, setRole, openOtpModal, logout } = useAuthStore();
  const { bookings } = useDealStore();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Top Profile Card */}
      <Card style={styles.userCard}>
        <View style={styles.userHeader}>
          <View style={styles.avatar}>
            <User size={28} color={Colors.primary} />
          </View>
          <View style={styles.userCol}>
            <Text style={styles.userName}>
              {isLoggedIn ? user?.fullName || 'Verified Citizen' : 'Guest Shopper'}
            </Text>
            <Text style={styles.userPhone}>
              {isLoggedIn ? `+91 ${user?.phone}` : 'Browse without login • 1-time OTP on booking'}
            </Text>
            <Badge
              label={`Active Mode: ${role.toUpperCase()}`}
              variant="primary"
              style={{ marginTop: 6 }}
            />
          </View>
        </View>

        {!isLoggedIn ? (
          <Button
            title="1-Tap Mobile OTP Login"
            onPress={() => openOtpModal('login and save your bookings')}
            size="sm"
            style={{ marginTop: Spacing.md }}
          />
        ) : (
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <LogOut size={15} color={Colors.danger} />
            <Text style={styles.logoutText}>Log Out from this Device</Text>
          </TouchableOpacity>
        )}
      </Card>

      {/* Role / Persona Switcher Section */}
      <Text style={styles.sectionTitle}>Switch User Persona (Demo)</Text>
      <Text style={styles.sectionSubtitle}>
        CityMart adapts screens according to the user persona:
      </Text>

      {ROLES.map((r) => {
        const isSelected = role === r.key;
        const IconComponent = r.icon;
        return (
          <TouchableOpacity
            key={r.key}
            activeOpacity={0.8}
            onPress={() => setRole(r.key)}
            style={[styles.roleCard, isSelected && styles.roleCardActive]}
          >
            <View style={[styles.roleIconCircle, isSelected && styles.roleIconCircleActive]}>
              <IconComponent
                size={20}
                color={isSelected ? '#FFF' : Colors.primary}
              />
            </View>
            <View style={styles.roleTextCol}>
              <Text style={[styles.roleTitle, isSelected && styles.roleTitleActive]}>
                {r.title}
              </Text>
              <Text style={styles.roleDesc}>{r.desc}</Text>
            </View>
          </TouchableOpacity>
        );
      })}

      {/* Recent Bookings Section */}
      <Text style={[styles.sectionTitle, { marginTop: Spacing.xl }]}>
        My Bookings & Orders ({bookings.length})
      </Text>

      {bookings.length === 0 ? (
        <Card style={styles.emptyBookingsCard}>
          <ShoppingBag size={28} color={Colors.textMuted} />
          <Text style={styles.emptyBookingsTitle}>No Deal Bookings Yet</Text>
          <Text style={styles.emptyBookingsSub}>
            Booked deals for pickup or home delivery will appear here with live status.
          </Text>
        </Card>
      ) : (
        bookings.map((b) => (
          <Card key={b.id} style={styles.bookingCard}>
            <View style={styles.bookingTopRow}>
              <Text style={styles.bookingId}>ORDER: {b.id.toUpperCase()}</Text>
              <Badge label={b.status.toUpperCase()} variant="success" />
            </View>
            <Text style={styles.bookingTitle}>{b.dealTitle}</Text>
            <Text style={styles.bookingStore}>Store: {b.storeName}</Text>
            <Text style={styles.bookingTotal}>
              Payable: ₹{b.totalAmount} ({b.deliveryType === 'delivery' ? 'Home Delivery' : 'Self-Pickup'})
            </Text>
          </Card>
        ))
      )}

      {/* App Info Footer */}
      <View style={styles.footerInfo}>
        <ShieldCheck size={16} color={Colors.textMuted} />
        <Text style={styles.footerText}>
          CityMart v1.0.0 • Connected to Neon Serverless PostgreSQL
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: 100,
  },
  userCard: {
    marginBottom: Spacing.lg,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  userCol: {
    flex: 1,
  },
  userName: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  userPhone: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.md,
    paddingVertical: 8,
    gap: 6,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.danger,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.md,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginBottom: Spacing.sm,
    ...Shadows.subtle,
  },
  roleCardActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  roleIconCircle: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surfaceSubtle,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  roleIconCircleActive: {
    backgroundColor: Colors.primary,
  },
  roleTextCol: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  roleTitleActive: {
    color: Colors.primaryDark,
  },
  roleDesc: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
    lineHeight: 15,
  },
  emptyBookingsCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    marginTop: Spacing.sm,
  },
  emptyBookingsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 8,
  },
  emptyBookingsSub: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  bookingCard: {
    marginTop: Spacing.sm,
  },
  bookingTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingId: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
  },
  bookingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 4,
  },
  bookingStore: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bookingTotal: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 6,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl,
    marginBottom: Spacing.lg,
    gap: 6,
  },
  footerText: {
    fontSize: 11,
    color: Colors.textMuted,
  },
});
