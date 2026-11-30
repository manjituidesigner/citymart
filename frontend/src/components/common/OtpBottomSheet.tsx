import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { Button } from './Button';
import { useAuthStore } from '../../store/authStore';
import { ShieldCheck, X } from 'lucide-react-native';

export const OtpBottomSheet: React.FC = () => {
  const { isOtpModalOpen, pendingAction, closeOtpModal, loginWithOtp } = useAuthStore();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  if (!isOtpModalOpen) return null;

  const handleSendOtp = () => {
    if (phoneNumber.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOtp = () => {
    if (otp.length < 4) {
      setError('Enter 4-digit OTP (e.g. 1234)');
      return;
    }
    loginWithOtp(phoneNumber, name || 'City Mart User');
    setStep('phone');
    setPhoneNumber('');
    setOtp('');
  };

  const handleClose = () => {
    setStep('phone');
    setError('');
    closeOtpModal();
  };

  return (
    <Modal visible={isOtpModalOpen} transparent animationType="slide">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <TouchableOpacity activeOpacity={1} onPress={handleClose} style={styles.backdrop} />
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <ShieldCheck size={22} color={Colors.primary} />
            </View>
            <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
              <X size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>
            {step === 'phone' ? 'One-Time Fast Login' : 'Enter 4-Digit OTP'}
          </Text>
          <Text style={styles.subtitle}>
            {step === 'phone'
              ? pendingAction
                ? `Please enter your mobile to ${pendingAction}. No password needed!`
                : 'Browse freely anytime. Login once to book deals & connect directly.'
              : `We sent an instant code to +91 ${phoneNumber}`}
          </Text>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {step === 'phone' ? (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Your Name (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Amit Sharma"
                placeholderTextColor={Colors.textMuted}
                value={name}
                onChangeText={setName}
              />

              <Text style={[styles.label, { marginTop: Spacing.md }]}>Mobile Number</Text>
              <View style={styles.phoneInputRow}>
                <View style={styles.prefixContainer}>
                  <Text style={styles.prefixText}>🇮🇳 +91</Text>
                </View>
                <TextInput
                  style={[styles.input, styles.phoneInput]}
                  placeholder="98XXXXXXXX"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="phone-pad"
                  maxLength={10}
                  value={phoneNumber}
                  onChangeText={(val) => {
                    setPhoneNumber(val);
                    setError('');
                  }}
                />
              </View>

              <Button
                title="Send Instant OTP"
                onPress={handleSendOtp}
                size="lg"
                style={{ marginTop: Spacing.xl }}
              />
            </View>
          ) : (
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, styles.otpInput]}
                placeholder="1 2 3 4"
                placeholderTextColor={Colors.textMuted}
                keyboardType="number-pad"
                maxLength={4}
                value={otp}
                onChangeText={(val) => {
                  setOtp(val);
                  setError('');
                }}
              />

              <Text style={styles.hintText}>
                Demo OTP: Enter any 4 digits (e.g. 1234)
              </Text>

              <Button
                title="Verify & Continue"
                onPress={handleVerifyOtp}
                size="lg"
                style={{ marginTop: Spacing.lg }}
              />

              <TouchableOpacity
                onPress={() => setStep('phone')}
                style={styles.changePhoneBtn}
              >
                <Text style={styles.changePhoneText}>Change Mobile Number</Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={styles.footerNote}>
            🔒 Your session stays logged in on this device permanently.
          </Text>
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
    padding: Spacing.xxl,
    ...Shadows.floating,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtn: {
    padding: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  inputContainer: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefixContainer: {
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    marginRight: Spacing.sm,
  },
  prefixText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  phoneInput: {
    flex: 1,
    letterSpacing: 1,
  },
  otpInput: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 8,
    paddingVertical: 14,
  },
  hintText: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
  errorText: {
    fontSize: 13,
    color: Colors.danger,
    marginBottom: Spacing.md,
    fontWeight: '500',
  },
  changePhoneBtn: {
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingVertical: 6,
  },
  changePhoneText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  footerNote: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.lg,
  },
});
