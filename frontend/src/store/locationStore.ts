import { create } from 'zustand';
import { City, Market, Store } from '../types';
import { CITIES, MARKETS, STORES } from '../data/mockData';

interface LocationState {
  currentCity: City;
  availableCities: City[];
  nearbyMarkets: Market[];
  selectedMarketId: string | null;
  searchQuery: string;
  selectedCategory: string | null;
  selectedStoreTypeFilter: 'all' | 'big_stores' | 'local_shops';
  deliveryOnlyFilter: boolean;
  isCityModalOpen: boolean;

  setCity: (city: City) => void;
  selectMarket: (marketId: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  setStoreTypeFilter: (filter: 'all' | 'big_stores' | 'local_shops') => void;
  setDeliveryOnlyFilter: (val: boolean) => void;
  openCityModal: () => void;
  closeCityModal: () => void;
  getFilteredStores: () => Store[];
}

export const useLocationStore = create<LocationState>((set, get) => ({
  currentCity: CITIES[0],
  availableCities: CITIES,
  nearbyMarkets: MARKETS,
  selectedMarketId: null,
  searchQuery: '',
  selectedCategory: null,
  selectedStoreTypeFilter: 'all',
  deliveryOnlyFilter: false,
  isCityModalOpen: false,

  setCity: (city: City) => {
    const cityMarkets = MARKETS.filter((m) => m.cityId === city.id);
    set({
      currentCity: city,
      nearbyMarkets: cityMarkets.length > 0 ? cityMarkets : MARKETS,
      selectedMarketId: null,
      isCityModalOpen: false,
    });
  },

  selectMarket: (marketId: string | null) => set({ selectedMarketId: marketId }),

  setSearchQuery: (query: string) => set({ searchQuery: query }),

  setSelectedCategory: (category: string | null) =>
    set((state) => ({
      selectedCategory: state.selectedCategory === category ? null : category,
    })),

  setStoreTypeFilter: (filter: 'all' | 'big_stores' | 'local_shops') =>
    set({ selectedStoreTypeFilter: filter }),

  setDeliveryOnlyFilter: (val: boolean) => set({ deliveryOnlyFilter: val }),

  openCityModal: () => set({ isCityModalOpen: true }),
  closeCityModal: () => set({ isCityModalOpen: false }),

  getFilteredStores: () => {
    const { searchQuery, selectedCategory, selectedStoreTypeFilter, deliveryOnlyFilter } = get();
    return STORES.filter((store) => {
      // 1. Search Query (Matches store name, category, address, or popular products like 'Hair Oil')
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = store.name.toLowerCase().includes(q);
        const matchCat = store.category.toLowerCase().includes(q);
        const matchProducts = store.popularProducts.some((p) => p.toLowerCase().includes(q));
        if (!matchName && !matchCat && !matchProducts) {
          return false;
        }
      }

      // 2. Category Filter
      if (selectedCategory) {
        if (!store.category.toLowerCase().includes(selectedCategory.toLowerCase())) {
          return false;
        }
      }

      // 3. Store Type Filter (Big Stores like DMart / BigBazaar vs Small Retailers)
      if (selectedStoreTypeFilter === 'big_stores') {
        const isBig = ['dmart', 'big_bazaar', 'reliance_smart', 'easy_day'].includes(store.storeType);
        if (!isBig) return false;
      } else if (selectedStoreTypeFilter === 'local_shops') {
        const isLocal = ['local_shop', 'boutique', 'showroom'].includes(store.storeType);
        if (!isLocal) return false;
      }

      // 4. Delivery Only
      if (deliveryOnlyFilter && !store.isDeliveryEnabled) {
        return false;
      }

      return true;
    });
  },
}));
