export type UserRole = 'guest' | 'business' | 'dealer' | 'job_seeker';

export interface User {
  id: string;
  phone: string;
  fullName?: string;
  role: UserRole;
  avatarUrl?: string;
  cityId?: string;
  createdAt: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
  latitude: number;
  longitude: number;
  popularMarkets: string[];
}

export interface Market {
  id: string;
  cityId: string;
  name: string;
  areaName: string;
  totalShops: number;
  distanceKm?: number;
}

export type StoreType = 'local_shop' | 'dmart' | 'big_bazaar' | 'reliance_smart' | 'easy_day' | 'boutique' | 'showroom';

export interface Store {
  id: string;
  name: string;
  category: string;
  storeType: StoreType;
  marketName: string;
  cityName: string;
  address: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  contactPhone: string;
  whatsappNumber: string;
  imageUrl: string;
  isSponsored?: boolean;
  isDeliveryEnabled: boolean;
  maxDeliveryRadiusKm: number;
  deliveryFee: number;
  freeDeliveryThreshold?: number;
  popularProducts: string[];
  todayDealsCount: number;
  profileCompletionPercentage: number;
  daysRemainingBeforeDelete?: number;
}

export type DealType = 'today_deal' | 'weekly_sale' | 'clearance';

export interface Deal {
  id: string;
  storeId: string;
  storeName: string;
  storeType: StoreType;
  marketName: string;
  distanceKm: number;
  title: string;
  category: string;
  originalPrice: number;
  discountedPrice: number;
  dealType: DealType;
  discountPercent: number;
  imageUrl: string;
  expiresInHours: number;
  isDeliveryAvailable: boolean;
  isPickupAvailable: boolean;
  stockStatus: 'available' | 'limited' | 'sold_out';
}

export interface Booking {
  id: string;
  dealId: string;
  dealTitle: string;
  storeName: string;
  storePhone: string;
  customerName: string;
  customerPhone: string;
  deliveryType: 'pickup' | 'delivery';
  deliveryAddress?: string;
  itemPrice: number;
  deliveryCharge: number;
  totalAmount: number;
  status: 'confirmed' | 'ready_for_pickup' | 'out_for_delivery' | 'delivered';
  bookedAt: string;
}

export interface JobPost {
  id: string;
  storeName: string;
  marketName: string;
  cityName: string;
  title: string;
  roleCategory: 'helper' | 'salesman' | 'cleaner' | 'billing_clerk' | 'delivery_boy' | 'tailor';
  salaryMonthly: number;
  dutyHours: string;
  salaryPayoutDate: string; // e.g. '5th of every month'
  qualification: string;
  experienceRequired: string;
  contactPhone: string;
  postedDate: string;
  vacancies: number;
}

export interface PhonebookEntry {
  id: string;
  cityName: string;
  serviceName: string;
  category: 'doctor' | 'electrician' | 'plumber' | 'mechanic' | 'carpenter' | 'painter' | 'tailor' | 'emergency';
  contactPerson: string;
  phoneNumber: string;
  whatsappNumber?: string;
  address: string;
  experienceYears?: number;
  isVerified: boolean;
}

export interface DealerProduct {
  id: string;
  dealerName: string;
  cityName: string;
  productName: string;
  category: string;
  wholesalePrice: number;
  suggestedRetailPrice: number;
  minimumOrderQuantity: string;
  contactPhone: string;
  whatsappNumber: string;
  description: string;
}

export interface StaffMember {
  id: string;
  fullName: string;
  roleTitle: string;
  phone: string;
  monthlySalary: number;
  dailyWage: number;
  joiningDate: string;
  idProof: string;
  currentMonthAttendance: {
    present: number;
    absent: number;
    halfDay: number;
    leave: number;
  };
  advanceSalaryTaken: number;
  currentDayStatus: 'present' | 'absent' | 'half_day' | 'leave';
}

export interface BusinessAnalytics {
  viewsThisMonth: number;
  callsReceived: number;
  dealsBooked: number;
  deliveriesCompleted: number;
  appGeneratedRevenue: number;
  activeDealsCount: number;
}
