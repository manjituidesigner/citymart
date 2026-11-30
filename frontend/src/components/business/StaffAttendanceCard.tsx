import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../../constants/theme';
import { Card } from '../common/Card';
import { StaffMember } from '../../types';
import { useBusinessStore } from '../../store/businessStore';
import { PlusCircle } from 'lucide-react-native';

interface StaffAttendanceCardProps {
  staff: StaffMember;
}

export const StaffAttendanceCard: React.FC<StaffAttendanceCardProps> = ({ staff }) => {
  const { updateStaffAttendance, giveAdvanceCash } = useBusinessStore();
  const [showAdvanceInput, setShowAdvanceInput] = useState(false);
  const [advanceAmount, setAdvanceAmount] = useState('');

  const handleAdvanceSubmit = () => {
    const amt = parseInt(advanceAmount, 10);
    if (!isNaN(amt) && amt > 0) {
      giveAdvanceCash(staff.id, amt);
      setAdvanceAmount('');
      setShowAdvanceInput(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return Colors.success;
      case 'absent':
        return Colors.danger;
      case 'half_day':
        return Colors.warning;
      case 'leave':
        return Colors.info;
      default:
        return Colors.textSecondary;
    }
  };

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{staff.fullName.charAt(0)}</Text>
        </View>
        <View style={styles.infoCol}>
          <Text style={styles.name}>{staff.fullName}</Text>
          <Text style={styles.roleTitle}>{staff.roleTitle}</Text>
          <Text style={styles.wageText}>
            Wage: ₹{staff.dailyWage}/day (₹{staff.monthlySalary.toLocaleString('en-IN')}/mo)
          </Text>
        </View>
        <View style={styles.advanceBadge}>
          <Text style={styles.advanceLabel}>Advance</Text>
          <Text style={styles.advanceVal}>₹{staff.advanceSalaryTaken}</Text>
        </View>
      </View>

      {/* Today Attendance Controls */}
      <Text style={styles.sectionLabel}>Mark Today&apos;s Attendance</Text>
      <View style={styles.attendanceButtonsRow}>
        {(['present', 'absent', 'half_day', 'leave'] as const).map((st) => {
          const isSelected = staff.currentDayStatus === st;
          return (
            <TouchableOpacity
              key={st}
              activeOpacity={0.8}
              onPress={() => updateStaffAttendance(staff.id, st)}
              style={[
                styles.attBtn,
                isSelected && { backgroundColor: getStatusColor(st), borderColor: getStatusColor(st) },
              ]}
            >
              <Text
                style={[
                  styles.attBtnText,
                  isSelected && styles.attBtnTextSelected,
                ]}
              >
                {st === 'half_day' ? 'Half' : st.charAt(0).toUpperCase() + st.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Monthly Summary */}
      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>
          Month Stats: {staff.currentMonthAttendance.present}P • {staff.currentMonthAttendance.absent}A • {staff.currentMonthAttendance.halfDay}HD • {staff.currentMonthAttendance.leave}L
        </Text>
        <TouchableOpacity
          onPress={() => setShowAdvanceInput(!showAdvanceInput)}
          style={styles.addAdvanceBtn}
        >
          <PlusCircle size={14} color={Colors.primary} />
          <Text style={styles.addAdvanceText}>Give Advance</Text>
        </TouchableOpacity>
      </View>

      {/* Advance Cash Input Dropdown */}
      {showAdvanceInput ? (
        <View style={styles.advanceInputBox}>
          <TextInput
            style={styles.advanceInput}
            placeholder="Enter advance ₹ amount..."
            placeholderTextColor={Colors.textMuted}
            keyboardType="number-pad"
            value={advanceAmount}
            onChangeText={setAdvanceAmount}
          />
          <TouchableOpacity onPress={handleAdvanceSubmit} style={styles.saveAdvanceBtn}>
            <Text style={styles.saveAdvanceBtnText}>Save</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
  },
  infoCol: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  roleTitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  wageText: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  advanceBadge: {
    alignItems: 'flex-end',
    backgroundColor: Colors.surfaceSubtle,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.md,
  },
  advanceLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  advanceVal: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.accent,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  attendanceButtonsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: Spacing.md,
  },
  attBtn: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surfaceSubtle,
  },
  attBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  attBtnTextSelected: {
    color: '#FFF',
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  summaryText: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  addAdvanceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addAdvanceText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
    marginLeft: 4,
  },
  advanceInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  advanceInput: {
    flex: 1,
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    fontSize: 13,
    color: Colors.textPrimary,
  },
  saveAdvanceBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 7,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  saveAdvanceBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
