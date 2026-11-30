import { create } from 'zustand';
import { StaffMember, BusinessAnalytics, Deal } from '../types';
import { STAFF_MEMBERS, INITIAL_ANALYTICS } from '../data/mockData';

interface BusinessState {
  profileCompletion: number; // e.g. 70%
  daysRemainingBeforeDelete: number; // 15-day rule
  isDeliveryEnabled: boolean;
  maxDeliveryRadiusKm: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  staff: StaffMember[];
  analytics: BusinessAnalytics;
  myDeals: Deal[];

  toggleDelivery: () => void;
  setDeliveryRadius: (radiusKm: number) => void;
  setDeliveryFee: (fee: number) => void;
  setFreeDeliveryThreshold: (threshold: number) => void;
  updateStaffAttendance: (staffId: string, status: 'present' | 'absent' | 'half_day' | 'leave') => void;
  giveAdvanceCash: (staffId: string, amount: number) => void;
  addStaffMember: (name: string, role: string, phone: string, salary: number) => void;
  completeProfileStep: () => void;
}

export const useBusinessStore = create<BusinessState>((set) => ({
  profileCompletion: 70,
  daysRemainingBeforeDelete: 11,
  isDeliveryEnabled: true,
  maxDeliveryRadiusKm: 5.0,
  deliveryFee: 30,
  freeDeliveryThreshold: 500,
  staff: STAFF_MEMBERS,
  analytics: INITIAL_ANALYTICS,
  myDeals: [],

  toggleDelivery: () => set((state) => ({ isDeliveryEnabled: !state.isDeliveryEnabled })),

  setDeliveryRadius: (radiusKm: number) => set({ maxDeliveryRadiusKm: radiusKm }),

  setDeliveryFee: (fee: number) => set({ deliveryFee: fee }),

  setFreeDeliveryThreshold: (threshold: number) => set({ freeDeliveryThreshold: threshold }),

  updateStaffAttendance: (staffId, status) => {
    set((state) => ({
      staff: state.staff.map((s) => {
        if (s.id !== staffId) return s;
        const currentStatus = s.currentDayStatus;
        const updatedAttendance = { ...s.currentMonthAttendance };

        // Adjust attendance counts
        if (currentStatus === 'present') updatedAttendance.present--;
        if (currentStatus === 'absent') updatedAttendance.absent--;
        if (currentStatus === 'half_day') updatedAttendance.halfDay--;
        if (currentStatus === 'leave') updatedAttendance.leave--;

        if (status === 'present') updatedAttendance.present++;
        if (status === 'absent') updatedAttendance.absent++;
        if (status === 'half_day') updatedAttendance.halfDay++;
        if (status === 'leave') updatedAttendance.leave++;

        return {
          ...s,
          currentDayStatus: status,
          currentMonthAttendance: updatedAttendance,
        };
      }),
    }));
  },

  giveAdvanceCash: (staffId, amount) => {
    set((state) => ({
      staff: state.staff.map((s) =>
        s.id === staffId ? { ...s, advanceSalaryTaken: s.advanceSalaryTaken + amount } : s
      ),
    }));
  },

  addStaffMember: (fullName, roleTitle, phone, monthlySalary) => {
    const dailyWage = Math.round(monthlySalary / 30);
    const newStaff: StaffMember = {
      id: 'st_' + Date.now(),
      fullName,
      roleTitle,
      phone,
      monthlySalary,
      dailyWage,
      joiningDate: 'Just Added',
      idProof: 'Pending Verification',
      currentMonthAttendance: { present: 1, absent: 0, halfDay: 0, leave: 0 },
      advanceSalaryTaken: 0,
      currentDayStatus: 'present',
    };
    set((state) => ({ staff: [...state.staff, newStaff] }));
  },

  completeProfileStep: () => {
    set((state) => ({
      profileCompletion: Math.min(100, state.profileCompletion + 15),
    }));
  },
}));
