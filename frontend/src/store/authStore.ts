import { create } from 'zustand';
import { User, UserRole } from '../types';

interface AuthState {
  user: User | null;
  role: UserRole;
  isLoggedIn: boolean;
  isOtpModalOpen: boolean;
  pendingAction: string | null;
  setRole: (role: UserRole) => void;
  openOtpModal: (pendingAction?: string) => void;
  closeOtpModal: () => void;
  loginWithOtp: (phone: string, fullName?: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: 'guest',
  isLoggedIn: false,
  isOtpModalOpen: false,
  pendingAction: null,

  setRole: (role: UserRole) => set({ role }),

  openOtpModal: (pendingAction) =>
    set({
      isOtpModalOpen: true,
      pendingAction: pendingAction || null,
    }),

  closeOtpModal: () =>
    set({
      isOtpModalOpen: false,
      pendingAction: null,
    }),

  loginWithOtp: (phone: string, fullName = 'City Shopper') => {
    set((state) => ({
      isLoggedIn: true,
      isOtpModalOpen: false,
      pendingAction: null,
      user: {
        id: 'user_' + Date.now(),
        phone,
        fullName,
        role: state.role === 'guest' ? 'guest' : state.role,
        createdAt: new Date().toISOString(),
      },
    }));
  },

  logout: () =>
    set({
      user: null,
      isLoggedIn: false,
      role: 'guest',
    }),
}));
