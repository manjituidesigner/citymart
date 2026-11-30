// CityMart iOS-inspired Design Tokens
export const Colors = {
  // Brand & Primary
  primary: '#2563EB', // Royal Blue
  primaryLight: '#EFF6FF',
  primaryDark: '#1D4ED8',

  // Accent & Deals
  accent: '#DC2626', // Deal Red
  accentLight: '#FEF2F2',

  // States
  success: '#16A34A', // Green
  successLight: '#DCFCE7',
  warning: '#F59E0B', // Amber
  warningLight: '#FEF3C7',
  info: '#0284C7',
  infoLight: '#E0F2FE',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',

  // Surfaces & Backgrounds
  background: '#F5F6F8',
  surface: '#FFFFFF',
  surfaceSubtle: '#F9FAFB',
  border: '#E5E7EB',
  borderLight: '#F3F4F6',

  // Typography
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',

  // Overlays & Badges
  badgeBg: '#F3F4F6',
  overlay: 'rgba(17, 24, 39, 0.55)',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  sm: 6,
  md: 10,
  lg: 12, // Button default
  xl: 16, // Card default
  xxl: 20, // Large card / sheet
  full: 9999,
};

export const Shadows = {
  subtle: {
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },
  card: {
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  floating: {
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 5,
  },
};
