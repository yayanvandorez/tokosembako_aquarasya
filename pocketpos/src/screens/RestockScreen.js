import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../context/ProductContext';
import { Header } from '../components/Header';
import { ProductVisual } from '../components/ProductVisual';
import { calculateSAWRanking } from '../utils/inventoryMath';
import { SAW_WEIGHTS } from '../utils/constants';

const STATUS_FILTERS = ['Semua', 'Perlu Restok', 'Kritis', 'Aman'];

export const RestockScreen = ({ navigation }) => {
  const { products } = useProducts();
  const [filter, setFilter] = useState('Semua');

  const rankedItems = useMemo(() => calculateSAWRanking(products), [products]);

  const counts = useMemo(() => {
    const kritis = rankedItems.filter((i) => i.restockStatus === 'Kritis').length;
    const perluRestok = rankedItems.filter((i) => i.needsRestock).length;
    const aman = rankedItems.length - perluRestok;
    return { kritis, perluRestok, aman };
  }, [rankedItems]);

  const filtered = useMemo(() => {
    if (filter === 'Semua') return rankedItems;
    if (filter === 'Perlu Restok') return rankedItems.filter((i) => i.needsRestock);
    return rankedItems.filter((i) => i.restockStatus === filter);
  }, [rankedItems, filter]);

  const getStatusStyle = (status) => {
    if (status === 'Kritis') {
      return { bg: '#FEE2E2', fg: '#B91C1C', bar: '#DC2626' };
    }
    if (status === 'Perlu Restok') {
      return { bg: '#FEF3C7', fg: '#92400E', bar: '#D97706' };
    }
    return { bg: '#DCFCE7', fg: '#166534', bar: '#059669' };
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Prioritas Restok (SAW & ROP)"
        subtitle="Rekomendasi pemesanan otomatis"
        rightElement={
          <TouchableOpacity
            style={styles.stockInBtn}
            onPress={() => navigation.navigate('StockIn')}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle-outline" size={16} color="#FFFFFF" />
            <Text style={styles.stockInBtnText}>Masuk</Text>
          </TouchableOpacity>
        }
      />

      {/* Summary KPI Row */}
      <View style={styles.kpiRow}>
        <View style={[styles.kpiCard, { backgroundColor: '#FEF3C7', borderColor: '#FDE68A' }]}>
          <Text style={[styles.kpiNum, { color: '#92400E' }]}>{counts.perluRestok}</Text>
          <Text style={styles.kpiLabel}>Perlu Restok</Text>
        </View>
        <View style={[styles.kpiCard, { backgroundColor: '#FEE2E2', borderColor: '#FECACA' }]}>
          <Text style={[styles.kpiNum, { color: '#B91C1C' }]}>{counts.kritis}</Text>
          <Text style={styles.kpiLabel}>Kritis (≤ SS)</Text>
        </View>
        <View style={[styles.kpiCard, { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' }]}>
          <Text style={[styles.kpiNum, { color: '#065F46' }]}>{counts.aman}</Text>
          <Text style={styles.kpiLabel}>Aman</Text>
        </View>
      </View>

      {/* Formula Info */}
      <View style={styles.formulaBox}>
        <Ionicons name="calculator-outline" size={16} color="#065F46" />
        <Text style={styles.formulaText}>
          ROP = (d × L) + SS  •  SAW: gap({SAW_WEIGHTS.gap.toFixed(2)}), d({SAW_WEIGHTS.demand.toFixed(2)}), L({SAW_WEIGHTS.leadTime.toFixed(2)}), harga cost({SAW_WEIGHTS.price.toFixed(2)})
        </Text>
      </View>

      {/* Filter Pills */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {STATUS_FILTERS.map((st) => {
            const active = filter === st;
            return (
              <TouchableOpacity
                key={st}
                style={[styles.filterPill, active && styles.filterPillActive]}
                onPress={() => setFilter(st)}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>
                  {st}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Ranked Product List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const st = getStatusStyle(item.restockStatus);
          const pct = Math.min(100, Math.max(0, Math.round(item.sawScore * 100)));
          return (
            <View style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.rankBadge}>
                  <Text style={styles.rankText}>#{item.rank}</Text>
                </View>

                <View style={styles.thumbBox}>
                  <ProductVisual product={item} compact />
                </View>

                <View style={styles.infoCol}>
                  <Text style={styles.productName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.unitMeta}>
                    {item.unit}
                    {item.sizeDetail ? ` (${item.sizeDetail})` : ''} • d:{item.avgDailyDemand} L:{item.leadTimeDays}h SS:{item.safetyStock}
                  </Text>
                </View>

                <View style={[styles.statusBadge, { backgroundColor: st.bg }]}>
                  <Text style={[styles.statusText, { color: st.fg }]}>
                    {item.restockStatus}
                  </Text>
                </View>
              </View>

              {/* Metrics row */}
              <View style={styles.metricsRow}>
                <View style={styles.metricItem}>
                  <Text style={styles.metricLabel}>Stok</Text>
                  <Text style={styles.metricValue}>{item.stock}</Text>
                </View>
                <View style={styles.metricItem}>
                  <Text style={styles.metricLabel}>ROP</Text>
                  <Text style={styles.metricValue}>{item.rop}</Text>
                </View>
                <View style={styles.metricItem}>
                  <Text style={styles.metricLabel}>Selisih</Text>
                  <Text
                    style={[
                      styles.metricValue,
                      item.gap > 0 ? { color: '#DC2626' } : { color: '#059669' },
                    ]}
                  >
                    {item.gap > 0 ? `-${item.gap}` : `+${item.stock - item.rop}`}
                  </Text>
                </View>
                <View style={styles.metricItem}>
                  <Text style={styles.metricLabel}>Skor SAW</Text>
                  <Text style={[styles.metricValue, { color: '#1D4ED8' }]}>
                    {item.sawScore.toFixed(4)}
                  </Text>
                </View>
              </View>

              {/* Score bar + quick action */}
              <View style={styles.bottomRow}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${pct}%`, backgroundColor: st.bar },
                    ]}
                  />
                </View>

                <TouchableOpacity
                  style={styles.restockBtn}
                  onPress={() =>
                    navigation.navigate('StockIn', { productId: item.id })
                  }
                  activeOpacity={0.8}
                >
                  <Ionicons name="add" size={14} color="#059669" />
                  <Text style={styles.restockBtnText}>Restok</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="checkmark-circle-outline" size={44} color="#A7F3D0" />
            <Text style={styles.emptyText}>Tidak ada barang pada kategori ini</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  stockInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#059669',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    gap: 4,
  },
  stockInBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  kpiRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
  },
  kpiCard: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
  },
  kpiNum: {
    fontSize: 20,
    fontWeight: '900',
  },
  kpiLabel: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: '600',
    marginTop: 2,
  },
  formulaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    marginHorizontal: 16,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    gap: 6,
  },
  formulaText: {
    flex: 1,
    fontSize: 11,
    color: '#065F46',
    fontWeight: '600',
  },
  filterContainer: {
    marginTop: 10,
    paddingBottom: 8,
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterPillActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  filterText: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    ...Platform.select({
      web: { boxShadow: '0 1px 4px rgba(0, 0, 0, 0.05)' },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: { elevation: 1 },
    }),
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rankBadge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  thumbBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
  },
  infoCol: {
    flex: 1,
  },
  productName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  unitMeta: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  metricItem: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '800',
    color: '#111827',
    marginTop: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  barTrack: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  restockBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 2,
  },
  restockBtnText: {
    color: '#059669',
    fontSize: 11,
    fontWeight: '700',
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    marginTop: 8,
    fontSize: 14,
    color: '#6B7280',
  },
});
