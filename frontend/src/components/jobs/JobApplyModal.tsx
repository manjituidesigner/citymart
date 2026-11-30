import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { Button } from '../common/Button';
import { JobPost } from '../../types';
import { useAuthStore } from '../../store/authStore';
import { X, CheckCircle2, Briefcase } from 'lucide-react-native';

interface JobApplyModalProps {
  job: JobPost | null;
  visible: boolean;
  onClose: () => void;
}

export const JobApplyModal: React.FC<JobApplyModalProps> = ({ job, visible, onClose }) => {
  const { isLoggedIn, user, openOtpModal } = useAuthStore();
  const [name, setName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [experience, setExperience] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!visible || !job) return null;

  const handleApply = () => {
    if (!isLoggedIn) {
      openOtpModal('apply for this market job');
      return;
    }
    setIsSuccess(true);
  };

  const handleModalClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <TouchableOpacity activeOpacity={1} onPress={handleModalClose} style={styles.backdrop} />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Briefcase size={20} color={Colors.primary} />
              <Text style={styles.headerTitle}>Apply for Job</Text>
            </View>
            <TouchableOpacity onPress={handleModalClose} style={styles.closeBtn}>
              <X size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {isSuccess ? (
            <View style={styles.successContainer}>
              <CheckCircle2 size={54} color={Colors.success} />
              <Text style={styles.successTitle}>Application Submitted!</Text>
              <Text style={styles.successSub}>
                Aapki application {job.storeName} ke paas bhej di gayi hai. Wo aapse mobile number{' '}
                {phone || user?.phone} par contact karenge.
              </Text>
              <Button
                title="Done"
                onPress={handleModalClose}
                size="lg"
                style={{ width: '100%', marginTop: Spacing.xl }}
              />
            </View>
          ) : (
            <View>
              <View style={styles.jobBrief}>
                <Text style={styles.jobTitle}>{job.title}</Text>
                <Text style={styles.jobStore}>
                  {job.storeName} • {job.marketName}
                </Text>
                <Text style={styles.jobSalary}>
                  Salary: ₹{job.salaryMonthly.toLocaleString('en-IN')}/mo (Payout: {job.salaryPayoutDate})
                </Text>
              </View>

              <Text style={styles.label}>Your Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Ramesh Kumar"
                placeholderTextColor={Colors.textMuted}
                value={name}
                onChangeText={setName}
              />

              <Text style={[styles.label, { marginTop: Spacing.md }]}>Mobile Number</Text>
              <TextInput
                style={styles.input}
                placeholder="10-digit mobile"
                placeholderTextColor={Colors.textMuted}
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />

              <Text style={[styles.label, { marginTop: Spacing.md }]}>
                Experience or Note for Shopkeeper
              </Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="e.g. 1 saal ka experience hai kapdo ki dukaan par..."
                placeholderTextColor={Colors.textMuted}
                multiline
                numberOfLines={3}
                value={experience}
                onChangeText={setExperience}
              />

              <Button
                title={isLoggedIn ? 'Submit Application' : 'Verify Mobile & Apply'}
                onPress={handleApply}
                size="lg"
                style={{ marginTop: Spacing.xl, marginBottom: Spacing.lg }}
              />
            </View>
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
    padding: Spacing.xl,
    ...Shadows.floating,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginLeft: 8,
  },
  closeBtn: {
    padding: 6,
  },
  jobBrief: {
    backgroundColor: Colors.surfaceSubtle,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  jobTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  jobStore: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  jobSalary: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 4,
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
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: Spacing.md,
  },
  successSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
});
