import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import { Colors, BorderRadius, Shadows } from '../../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'accent' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
}) => {
  const getColors = () => {
    switch (variant) {
      case 'accent':
        return { bg: Colors.accent, text: Colors.textInverse, border: 'transparent' };
      case 'secondary':
        return { bg: Colors.surfaceSubtle, text: Colors.textPrimary, border: 'transparent' };
      case 'outline':
        return { bg: 'transparent', text: Colors.primary, border: Colors.border };
      case 'danger':
        return { bg: Colors.danger, text: Colors.textInverse, border: 'transparent' };
      default:
        return { bg: Colors.primary, text: Colors.textInverse, border: 'transparent' };
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return { py: 7, px: 12, fontSize: 13 };
      case 'lg':
        return { py: 15, px: 24, fontSize: 16 };
      default:
        return { py: 11, px: 18, fontSize: 14 };
    }
  };

  const { bg, text, border } = getColors();
  const { py, px, fontSize } = getPadding();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor: disabled ? Colors.border : bg,
          borderColor: border,
          paddingVertical: py,
          paddingHorizontal: px,
        },
        variant === 'primary' && !disabled ? Shadows.subtle : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={text} size="small" />
      ) : (
        <View style={styles.content}>
          {icon ? <View style={styles.iconContainer}>{icon}</View> : null}
          <Text
            style={[
              styles.text,
              { color: disabled ? Colors.textMuted : text, fontSize },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: 6,
  },
  text: {
    fontWeight: '600',
    letterSpacing: -0.2,
  },
});
