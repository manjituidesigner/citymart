import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants/theme';
import { ProfileCompletionBanner } from '../components/business/ProfileCompletionBanner';
import { AnalyticsCard } from '../components/business/AnalyticsCard';
import { DeliverySettingsCard } from '../components/business/DeliverySettingsCard';
import { StaffAttendanceCard } from '../components/business/StaffAttendanceCard';
import { Button } from '../components/common/Button';
import { useBusinessStore } from '../store/businessStore';
import { Store, Users, PlusCircle, Tag, Package, ArrowRight } from 'lucide-react-native';

interface BusinessDashboardProps {
  onNavigateToDealerCatalog: () => void;
}

export const BusinessDashboardScreen: React.FC<BusinessDashboardProps> = ({
  onNavigateToDealerCatalog,
}) => {
  const { staff, addStaffMember } = useBusinessStore();
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');
  const [newStaffPhone, setNewStaffPhone] = useState('');
  const [newStaffSalary, setNewStaffSalary] = useState('');

  const handleCreateStaff = () => {
    if (!newStaffName.trim() || !newStaffSalary.trim()) {
      Alert.alert('Error', 'Please enter staff name and monthly salary');
      return;
    }
    const salary = parseInt(newStaffSalary, 10) || 10000;
    addStaffMember(newStaffName, newStaffRole || 'Shop Assistant', newStaffPhone, salary);
    setNewStaffName('');
    setNewStaffRole('');
    setNewStaffPhone('');
    setNewStaffSalary('');
    setShowAddStaffModal(false);
    Alert.alert('Success', 'Staff member added successfully!');
  };

  const handlePostDeal = () => {
    Alert.alert(
      'Post Special Deal',
      'Choose Product from catalog, set discount price (e.g. 25% off) and timer (e.g. Today 24h). Your deal will instantly appear on the "Today Deal" tab for all city users!',
      [{ text: 'Got it' }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconCircle}>
            <Store size={18} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Merchant Business Suite</Text>
            <Text style={styles.headerSub}>Royal Men Fashion • Model Town</Text>
          </View>
        </View>

        <TouchableOpacity onPress={handlePostDeal} style={styles.postDealBtn}>
          <Tag size={14} color="#FFF" />
          <Text style={styles.postDealText}>+ Post Deal</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 15-Day Profile Completion Countdown Banner */}
        <ProfileCompletionBanner />

        {/* Analytics & Monetization */}
        <AnalyticsCard />

        {/* B2B Wholesaler / Dealer Banner */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={onNavigateToDealerCatalog}
          style={styles.dealerBanner}
        >
          <View style={styles.dealerLeft}>
            <View style={styles.packageIconCircle}>
              <Package size={20} color={Colors.primary} />
            </View>
            <View style={styles.dealerTextCol}>
              <Text style={styles.dealerTitle}>Connect to City B2B Wholesalers</Text>
              <Text style={styles.dealerSub}>
                Order wholesale fabrics, FMCG, and goods directly without traveling
              </Text>
            </View>
          </View>
          <ArrowRight size={18} color={Colors.primary} />
        </TouchableOpacity>

        {/* Home Delivery Radius & Charges */}
        <DeliverySettingsCard />

        {/* Staff Management (Mini-HR) */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Users size={18} color={Colors.textPrimary} />
            <Text style={styles.sectionTitle}>Shop Staff & Attendance ({staff.length})</Text>
          </View>
          <TouchableOpacity
            onPress={() => setShowAddStaffModal(!showAddStaffModal)}
            style={styles.addStaffHeaderBtn}
          >
            <PlusCircle size={15} color={Colors.primary} />
            <Text style={styles.addStaffHeaderText}>Add Employee</Text>
          </TouchableOpacity>
        </View>

        {showAddStaffModal ? (
          <View style={styles.addStaffForm}>
            <Text style={styles.formTitle}>Add New Shop Employee</Text>
            <TextInput
              style={styles.input}
              placeholder="Employee Full Name"
              placeholderTextColor={Colors.textMuted}
              value={newStaffName}
              onChangeText={setNewStaffName}
            />
            <TextInput
              style={styles.input}
              placeholder="Role (e.g. Salesman, Helper, Cleaner)"
              placeholderTextColor={Colors.textMuted}
              value={newStaffRole}
              onChangeText={setNewStaffRole}
            />
            <TextInput
              style={styles.input}
              placeholder="Mobile Number"
              placeholderTextColor={Colors.textMuted}
              keyboardType="phone-pad"
              value={newStaffPhone}
              onChangeText={setNewStaffPhone}
            />
            <TextInput
              style={styles.input}
              placeholder="Monthly Salary (₹)"
              placeholderTextColor={Colors.textMuted}
              keyboardType="number-pad"
              value={newStaffSalary}
              onChangeText={setNewStaffSalary}
            />
            <View style={styles.formBtnRow}>
              <Button
                title="Cancel"
                variant="secondary"
                size="sm"
                onPress={() => setShowAddStaffModal(false)}
                style={{ flex: 1 }}
              />
              <Button
                title="Save Employee"
                size="sm"
                onPress={handleCreateStaff}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        ) : null}

        {staff.map((member) => (
          <StaffAttendanceCard key={member.id} staff={member} />
        ))}
      </ScrollView>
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
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  headerSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  postDealBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  postDealText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFF',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: 100,
  },
  dealerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryLight,
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  dealerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  packageIconCircle: {
    width: 38,
    height: 38,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  dealerTextCol: {
    flex: 1,
  },
  dealerTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  dealerSub: {
    fontSize: 11,
    color: Colors.primary,
    marginTop: 2,
    lineHeight: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  addStaffHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addStaffHeaderText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  addStaffForm: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  formTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  input: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    fontSize: 13,
    color: Colors.textPrimary,
  },
  formBtnRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: 4,
  },
});
