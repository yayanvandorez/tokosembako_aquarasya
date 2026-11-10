import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTransactions } from '../context/TransactionContext';
import { formatRupiah, formatDateTime } from '../utils/formatters';

export const HistoryScreen = ({ navigation }) => {
  const { transactions, getTodayStats, clearTransactions } = useTransactions();
  const { revenue, count } = getTodayStats();

  const handleClear = () => {
    if (transactions.length === 0) return;
    Alert.alert(
      'Hapus Riwayat Transaksi',
      'Apakah Anda yakin ingin menghapus seluruh riwayat transaksi?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Ya, Hapus Semua',
          style: 'destructive',
          onPress: clearTransactions,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Laporan & Riwayat</Text>
          <Text style={styles.headerSubtitle}>
            Rekap transaksi penjualan kasir
          </Text>
        </View>
        {transactions.length > 0 ? (
          <TouchableOpacity
            style={styles.trashHeaderButton}
            onPress={handleClear}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-bin-outline" size={18} color="#EF4444" />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Summary Stats Cards */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, styles.revenueCard]}>
          <View style={styles.statIconCircle}>
            <Ionicons name="wallet-outline" size={20} color="#059669" />
          </View>
          <Text style={styles.statLabel}>Omset Hari Ini</Text>
          <Text style={styles.statValueRevenue}>{formatRupiah(revenue)}</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconCircle, { backgroundColor: '#EFF6FF' }]}>
            <Ionicons name="receipt-outline" size={20} color="#3B82F6" />
          </View>
          <Text style={styles.statLabel}>Transaksi Hari Ini</Text>
          <Text style={styles.statValueCount}>{count} Nota</Text>
        </View>
      </View>

      {/* Transaction List */}
      <View style={styles.listSection}>
        <Text style={styles.listSectionTitle}>
          Riwayat Penjualan ({transactions.length})
        </Text>

        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const totalItemsCount = item.items.reduce(
              (sum, i) => sum + i.quantity,
              0
            );
            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate('Receipt', { transaction: item })}
                activeOpacity={0.7}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.badgeInvoice}>
                    <Text style={styles.invoiceText}>{item.id}</Text>
                  </View>
                  <Text style={styles.timestampText}>
                    {formatDateTime(item.timestamp)}
                  </Text>
                </View>

                <View style={styles.cardBody}>
                  <Text style={styles.itemSummaryText} numberOfLines={1}>
                    {item.items.map((i) => `${i.name} (${i.quantity})`).join(', ')}
                  </Text>
                  <Text style={styles.qtyBadge}>{totalItemsCount} item</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.cardFooter}>
                  <Text style={styles.totalLabel}>Total Bayar</Text>
                  <View style={styles.totalRowRight}>
                    <Text style={styles.totalAmountText}>
                      {formatRupiah(item.totalAmount)}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={16}
                      color="#9CA3AF"
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="receipt-outline" size={48} color="#D1D5DB" />
              <Text style={styles.emptyText}>Belum ada riwayat transaksi</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  trashHeaderButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    elevation: 1,
  },
  revenueCard: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  statIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  statValueRevenue: {
    fontSize: 17,
    fontWeight: '900',
    color: '#059669',
    marginTop: 4,
  },
  statValueCount: {
    fontSize: 17,
    fontWeight: '900',
    color: '#1F2937',
    marginTop: 4,
  },
  listSection: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 10,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeInvoice: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  invoiceText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
  },
  timestampText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  itemSummaryText: {
    flex: 1,
    fontSize: 13,
    color: '#4B5563',
    marginRight: 8,
  },
  qtyBadge: {
    fontSize: 11,
    color: '#6B7280',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  totalRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  totalAmountText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#059669',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 14,
    marginTop: 10,
  },
});

