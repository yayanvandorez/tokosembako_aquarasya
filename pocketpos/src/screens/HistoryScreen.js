import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTransactions } from '../context/TransactionContext';
import { useAuth } from '../context/AuthContext';
import { Header } from '../components/Header';
import { formatRupiah, formatDateTime } from '../utils/formatters';
import { showAlert, showConfirm } from '../utils/dialog';

export const HistoryScreen = ({ navigation }) => {
  const { transactions, getTodayStats, clearTransactions } = useTransactions();
  const { isAdmin } = useAuth();
  const [scope, setScope] = useState('Semua');

  const todayStats = getTodayStats();

  const visibleTransactions = useMemo(() => {
    if (scope === 'Hari Ini') {
      return todayStats.transactions;
    }
    return transactions;
  }, [scope, todayStats.transactions, transactions]);

  const handleClear = () => {
    if (!isAdmin || transactions.length === 0) return;
    showConfirm(
      'Hapus Riwayat Transaksi',
      'Apakah Anda yakin ingin menghapus seluruh riwayat transaksi?',
      async () => {
        const res = await clearTransactions();
        if (!res.ok) {
          showAlert('Gagal Menghapus', res.error);
        }
      },
      { confirmText: 'Ya, Hapus Semua', destructive: true }
    );
  };

  const handleExportCSV = () => {
    if (visibleTransactions.length === 0) {
      showAlert('Data Kosong', 'Belum ada transaksi untuk diekspor.');
      return;
    }
    const header = 'No_Nota,Waktu,Kasir,Jumlah_Item,Subtotal,PPN,Total,Tunai,Kembali';
    const rows = visibleTransactions.map((tx) => {
      const qty = tx.items.reduce((s, i) => s + (Number(i.quantity) || 0), 0);
      return [
        tx.id,
        `"${formatDateTime(tx.timestamp)}"`,
        `"${tx.cashier || '-'}"`,
        qty,
        tx.subtotal || 0,
        tx.tax || 0,
        tx.totalAmount || 0,
        tx.cashPaid || 0,
        tx.change || 0,
      ].join(',');
    });
    const csv = [header, ...rows].join('\n');

    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `laporan_aqua_rasya_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showAlert('Ekspor Berhasil', 'File CSV laporan penjualan telah diunduh.');
    } else {
      showAlert('Info Ekspor', 'Ekspor file CSV langsung tersedia di versi web.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Laporan & Riwayat"
        subtitle="Rekap transaksi penjualan AQUA RASYA"
        rightElement={
          <View style={styles.headerActions}>
            {visibleTransactions.length > 0 ? (
              <TouchableOpacity
                style={styles.exportHeaderButton}
                onPress={handleExportCSV}
                activeOpacity={0.75}
                accessibilityLabel="Ekspor CSV"
              >
                <Ionicons name="download-outline" size={16} color="#059669" />
              </TouchableOpacity>
            ) : null}
            {isAdmin && transactions.length > 0 ? (
              <TouchableOpacity
                style={styles.trashHeaderButton}
                onPress={handleClear}
                activeOpacity={0.7}
                accessibilityLabel="Hapus semua riwayat"
              >
                <Ionicons name="trash-bin-outline" size={18} color="#EF4444" />
              </TouchableOpacity>
            ) : null}
          </View>
        }
      />

      {/* Summary Stats Cards */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, styles.revenueCard]}>
          <View style={styles.statIconCircle}>
            <Ionicons name="wallet-outline" size={20} color="#059669" />
          </View>
          <Text style={styles.statLabel}>Omset Hari Ini</Text>
          <Text style={styles.statValueRevenue} numberOfLines={1}>
            {formatRupiah(todayStats.revenue)}
          </Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconCircle, { backgroundColor: '#EFF6FF' }]}>
            <Ionicons name="receipt-outline" size={20} color="#3B82F6" />
          </View>
          <Text style={styles.statLabel}>Transaksi Hari Ini</Text>
          <Text style={styles.statValueCount}>{todayStats.count} Nota</Text>
        </View>
      </View>

      {/* Filter Pills */}
      <View style={styles.filterRow}>
        {['Semua', 'Hari Ini'].map((tab) => {
          const active = scope === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.filterPill, active && styles.filterPillActive]}
              onPress={() => setScope(tab)}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Transaction List */}
      <View style={styles.listSection}>
        <Text style={styles.listSectionTitle}>
          Riwayat Penjualan ({visibleTransactions.length})
        </Text>

        <FlatList
          data={visibleTransactions}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const totalItemsCount = item.items.reduce(
              (sum, i) => sum + (Number(i.quantity) || 0),
              0
            );
            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() =>
                  navigation.navigate('Receipt', {
                    transaction: item,
                    fromHistory: true,
                  })
                }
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
                    {item.items
                      .map((i) => `${i.name} (${i.quantity} ${i.unit || 'Pcs'})`)
                      .join(', ')}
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
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  exportHeaderButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    alignItems: 'center',
    justifyContent: 'center',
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
    paddingBottom: 10,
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
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 10,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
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
    fontWeight: '600',
    color: '#4B5563',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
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
    gap: 8,
  },
  badgeInvoice: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    flexShrink: 1,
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
