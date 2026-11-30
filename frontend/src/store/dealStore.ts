import { create } from 'zustand';
import { Deal, DealType, Booking } from '../types';
import { DEALS } from '../data/mockData';

interface DealState {
  deals: Deal[];
  activeDealTab: DealType;
  selectedDealForBooking: Deal | null;
  isBookingModalOpen: boolean;
  bookings: Booking[];

  setActiveDealTab: (tab: DealType) => void;
  openBookingModal: (deal: Deal) => void;
  closeBookingModal: () => void;
  createBooking: (
    deal: Deal,
    customerName: string,
    customerPhone: string,
    deliveryType: 'pickup' | 'delivery',
    deliveryAddress?: string
  ) => Booking;
  getFilteredDeals: (searchQuery?: string, category?: string | null) => Deal[];
}

export const useDealStore = create<DealState>((set, get) => ({
  deals: DEALS,
  activeDealTab: 'today_deal',
  selectedDealForBooking: null,
  isBookingModalOpen: false,
  bookings: [],

  setActiveDealTab: (tab: DealType) => set({ activeDealTab: tab }),

  openBookingModal: (deal: Deal) =>
    set({
      selectedDealForBooking: deal,
      isBookingModalOpen: true,
    }),

  closeBookingModal: () =>
    set({
      selectedDealForBooking: null,
      isBookingModalOpen: false,
    }),

  createBooking: (deal, customerName, customerPhone, deliveryType, deliveryAddress) => {
    const deliveryFee = deliveryType === 'delivery' ? 30 : 0;
    const newBooking: Booking = {
      id: 'bk_' + Date.now(),
      dealId: deal.id,
      dealTitle: deal.title,
      storeName: deal.storeName,
      storePhone: '9812345678',
      customerName,
      customerPhone,
      deliveryType,
      deliveryAddress,
      itemPrice: deal.discountedPrice,
      deliveryCharge: deliveryFee,
      totalAmount: deal.discountedPrice + deliveryFee,
      status: 'confirmed',
      bookedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    set((state) => ({
      bookings: [newBooking, ...state.bookings],
      isBookingModalOpen: false,
      selectedDealForBooking: null,
    }));

    return newBooking;
  },

  getFilteredDeals: (searchQuery = '', category = null) => {
    const { deals, activeDealTab } = get();
    return deals.filter((deal) => {
      // 1. Tab match
      if (deal.dealType !== activeDealTab) {
        return false;
      }
      // 2. Category match
      if (category && !deal.category.toLowerCase().includes(category.toLowerCase())) {
        return false;
      }
      // 3. Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = deal.title.toLowerCase().includes(q);
        const matchStore = deal.storeName.toLowerCase().includes(q);
        const matchCat = deal.category.toLowerCase().includes(q);
        if (!matchTitle && !matchStore && !matchCat) {
          return false;
        }
      }
      return true;
    });
  },
}));
