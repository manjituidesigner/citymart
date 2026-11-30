import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../constants/theme';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { DEALERS } from '../data/mockData';
import { useLocationStore } from '../store/locationStore';
import { Phone, MessageSquare, ArrowLeft, ShieldAlert } from 'lucide-react-native';

interface DealerCatalogProps {
  onBack: () => void;
}

export const DealerCatalogScreen: React.FC<DealerCatalogProps> = ({ onBack }) => {
  const { currentCity } = useLocationStore();

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleWhatsApp = (wa: string) => {
    Linking.openURL(`https://wa.me/91${wa}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={20} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>City B2B Wholesale Hub</Text>
          <Text style={styles.headerSub}>Wholesale suppliers in {currentCity.name}</Text>
        </View>
      </View>

      <FlatList
        data={DEALERS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.disclaimerBox}>
            <ShieldAlert size={18} color={Colors.info} />
            <Text style={styles.disclaimerText}>
              B2B Wholesale Portal: Exclusively for registered shopkeepers. Order bulk stock at mill/distributor rates.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Card style={styles.dealerCard}>
            <View style={styles.dealerTopRow}>
              <Badge label={item.category} variant="primary" />
              <Text style={styles.moqText}>MOQ: {item.minimumOrderQuantity}</Text>
            </View>

            <Text style={styles.productName}>{item.productName}</Text>
            <Text style={styles.dealerName}>Supplied by: {item.dealerName}</Text>

            <View style={styles.priceRow}>
              <View>
                <Text style={styles.priceLabel}>Wholesale Price</Text>
                <Text style={styles.wholesalePrice}>₹{item.wholesalePrice}</Text>
              </View>
              <View style={styles.retailCompare}>
                <Text style={styles.priceLabel}>Suggested Retail</Text>
                <Text style={styles.retailPrice}>₹{item.suggestedRetailPrice}</Text>
              </View>
            </View>

            <Text style={styles.descText}>{item.description}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity
                onPress={() => handleCall(item.contactPhone)}
                style={styles.callBtn}
              >
                <Phone size={15} color="#FFF" />
                <Text style={styles.callBtnText}>Call Wholesaler</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleWhatsApp(item.whatsappNumber)}
                style={styles.waBtn}
              >
                <MessageSquare size={16} color={Colors.success} />
              </TouchableOpacity>
            </View>
          </Card>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  backBtn: {
    padding: 6,
    marginRight: Spacing.md,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  headerSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: 100,
  },
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.infoLight,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    gap: 8,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 12,
    color: Colors.info,
    fontWeight: '600',
    lineHeight: 16,
  },
  dealerCard: {
    marginBottom: Spacing.md,
  },
  dealerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  moqText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.accent,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 4,
  },
  dealerName: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceSubtle,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm + 2,
    marginTop: Spacing.sm,
    gap: Spacing.xl,
  },
  priceLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    textTransform: 'uppercase',
  },
  wholesalePrice: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  retailCompare: {},
  retailPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  descText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    lineHeight: 16,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 9,
    borderRadius: BorderRadius.lg,
    gap: 6,
  },
  callBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFF',
  },
  waBtn: {
    width: 42,
    height: 40,
    backgroundColor: Colors.successLight,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
