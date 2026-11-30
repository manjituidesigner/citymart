import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '../constants/theme';
import { Store, Tag, Briefcase, BookOpen, User, Building2 } from 'lucide-react-native';
import { useAuthStore } from '../store/authStore';

export type TabKey = 'home' | 'deals' | 'jobs' | 'phonebook' | 'business' | 'profile';

interface BottomTabBarProps {
  currentTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ currentTab, onTabChange }) => {
  const { role } = useAuthStore();

  const getMerchantTabInfo = () => {
    if (role === 'business') {
      return { key: 'business' as TabKey, label: 'My Store', icon: Building2 };
    }
    return { key: 'profile' as TabKey, label: 'Account', icon: User };
  };

  const merchantInfo = getMerchantTabInfo();

  const TABS = [
    { key: 'home' as TabKey, label: 'Explore', icon: Store },
    { key: 'deals' as TabKey, label: 'Deals', icon: Tag },
    { key: 'jobs' as TabKey, label: 'Jobs', icon: Briefcase },
    { key: 'phonebook' as TabKey, label: 'Directory', icon: BookOpen },
    merchantInfo,
  ];

  return (
    <View style={styles.container}>
      <View style={styles.bar}>
        {TABS.map((tab) => {
          const isSelected = currentTab === tab.key;
          const Icon = tab.icon;
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.7}
              onPress={() => onTabChange(tab.key)}
              style={styles.tabItem}
            >
              <View style={[styles.iconWrapper, isSelected && styles.iconWrapperActive]}>
                <Icon
                  size={20}
                  color={isSelected ? Colors.primary : Colors.textMuted}
                />
              </View>
              <Text style={[styles.tabLabel, isSelected && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingTop: 8,
    paddingHorizontal: Spacing.md,
    ...Shadows.card,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    padding: 4,
    borderRadius: BorderRadius.full,
  },
  iconWrapperActive: {
    backgroundColor: Colors.primaryLight,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textMuted,
    marginTop: 2,
  },
  tabLabelActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
