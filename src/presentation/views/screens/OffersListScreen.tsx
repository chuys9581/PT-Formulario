import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '../../../core/theme/colors';
import { ArrowLeft, Sun, Moon } from 'lucide-react-native';
import { router } from 'expo-router';
import { OffersApi } from '../../../data/api/OffersApi';
import { useCustomTheme } from '../../../core/theme/ThemeContext';
import { useOffersListViewModel, OfferListItem } from '../../viewmodels/useOffersListViewModel';
import { OfferTicketPreview } from '../components/OfferTicketPreview';

export const OffersListScreen: React.FC = () => {
  const Colors = useThemeColors();
  const { isDark, toggleTheme } = useCustomTheme();
  const { offers, loading, refresh } = useOffersListViewModel(OffersApi);

  const renderItem = ({ item }: { item: OfferListItem }) => (
    <OfferTicketPreview
      offerName={item.name}
      dateRangeStr={item.dateRange}
      finalPrice={item.finalPrice}
      originalPriceStr={item.originalPrice}
      savings={item.savings}
    />
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors.background }]}>
      <View style={styles.headerRow}>
        <View style={styles.leftHeader}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft color={Colors.text} size={24} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: Colors.text }]}>Mis ofertas</Text>
        </View>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeToggleBtn}>
          {isDark ? <Sun color={Colors.text} size={22} /> : <Moon color={Colors.text} size={22} />}
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={offers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} tintColor={Colors.primary} />}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { color: Colors.textSecondary }]}>No hay ofertas creadas aún.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
  leftHeader: { flexDirection: 'row', alignItems: 'center' },
  backButton: { marginRight: 16 },
  title: { fontSize: 22, fontWeight: 'bold' },
  themeToggleBtn: { padding: 8, borderRadius: 20 },
  listContent: { padding: 20, paddingBottom: 40 },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16 },
});
