import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Share,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatRupiah, formatDateTime } from '../utils/formatters';

export const ReceiptScreen = ({ route, navigation }) => {
  const { transaction } = route.params || {};

  if (!transaction) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text>Data transaksi tidak ditemukan.</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Kasir' })}
          >
            <Text style={styles.backButtonText}>Kembali ke Kasir</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleShareReceipt = async () => {
    try {
      const itemsText = transaction.items
        .map(
          (item) =>
            `${item.name} (${item.quantity}x) = ${formatRupiah(item.subtotal)}`
        )
        .join('\n');

      const message = `================================
     TOKO BERKAH KELONTONG
================================
No. Nota: ${transaction.id}
Waktu   : ${formatDateTime(transaction.timestamp)}
Kasir   : ${transaction.cashier || 'Kasir Kelontong'}
--------------------------------
${itemsText}
--------------------------------
Subtotal : ${formatRupiah(transaction.subtotal)}
PPN      : ${formatRupiah(transaction.tax || 0)}
TOTAL    : ${formatRupiah(transaction.totalAmount)}
Bayar    : ${formatRupiah(transaction.cashPaid)}
Kembali  : ${formatRupiah(transaction.change)}
================================
Terima kasih telah berbelanja di Toko Berkah!`;

      if (Share && typeof Share.share === 'function') {
        await Share.share({
          message,
          title: `Struk Belanja ${transaction.id}`,
        });
      } else {
        Alert.alert('Struk Kasir', 'Fitur bagikan struk aktif di perangkat HP.');
      }
    } catch (error) {
      Alert.alert('Info', 'Struk berhasil disimpan di riwayat transaksi.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Icon */}
        <View style={styles.successIconWrapper}>
          <View style={styles.successIconCircle}>
            <Ionicons name="checkmark" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.successTitle}>Pembayaran Berhasil!</Text>
          <Text style={styles.successSubtitle}>
            Transaksi telah disimpan di riwayat
          </Text>
        </View>

        {/* Receipt Paper Card */}
        <View style={styles.receiptCard}>
          <View style={styles.storeHeader}>
            <Text style={styles.storeName}>TOKO BERKAH KELONTONG</Text>
            <Text style={styles.storeAddress}>
              Sembako, Kebutuhan Rumah Tangga & Grosir
            </Text>
            <Text style={styles.storeAddress}>
              Jl. Pasar Baru No. 45, Indonesia
            </Text>
            <Text style={styles.storePhone}>Telp: (021) 7890-1234</Text>
          </View>

          <View style={styles.dashedLine} />

          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>No. Nota</Text>
            <Text style={styles.metaValue}>{transaction.id}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Waktu</Text>
            <Text style={styles.metaValue}>
              {formatDateTime(transaction.timestamp)}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Kasir</Text>
            <Text style={styles.metaValue}>{transaction.cashier || 'Kasir Kelontong'}</Text>
          </View>

          <View style={styles.dashedLine} />

          {/* Items List */}
          <View style={styles.itemsSection}>
            {transaction.items.map((item, idx) => (
              <View key={idx} style={styles.itemRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>
                    {item.quantity} x {formatRupiah(item.price)}
                  </Text>
                </View>
                <Text style={styles.itemSubtotal}>
                  {formatRupiah(item.subtotal)}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.dashedLine} />

          {/* Totals */}
          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>Subtotal</Text>
            <Text style={styles.calcValue}>
              {formatRupiah(transaction.subtotal)}
            </Text>
          </View>
          {transaction.tax > 0 ? (
            <View style={styles.calcRow}>
              <Text style={styles.calcLabel}>PPN (10%)</Text>
              <Text style={styles.calcValue}>
                {formatRupiah(transaction.tax)}
              </Text>
            </View>
          ) : null}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValue}>
              {formatRupiah(transaction.totalAmount)}
            </Text>
          </View>

          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>Tunai Diterima</Text>
            <Text style={styles.calcValue}>
              {formatRupiah(transaction.cashPaid)}
            </Text>
          </View>
          <View style={styles.calcRow}>
            <Text style={styles.changeLabel}>Kembalian</Text>
            <Text style={styles.changeValue}>
              {formatRupiah(transaction.change)}
            </Text>
          </View>

          <View style={styles.dashedLine} />

          {/* Footer Note */}
          <Text style={styles.footerNote}>
            Terima kasih telah berbelanja di Toko Berkah!{'\n'}Barang yang sudah dibeli tidak dapat ditukar kecuali ada perjanjian.
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShareReceipt}
            activeOpacity={0.8}
          >
            <Ionicons name="share-social-outline" size={18} color="#059669" />
            <Text style={styles.shareButtonText}>Bagikan Struk</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.doneButton}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Kasir' })}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-done" size={20} color="#FFFFFF" />
            <Text style={styles.doneButtonText}>Transaksi Baru</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#059669',
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFF',
    fontWeight: '700',
  },
  successIconWrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },
  successIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    elevation: 3,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  successSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  receiptCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  storeHeader: {
    alignItems: 'center',
    marginBottom: 10,
  },
  storeName: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
    letterSpacing: 0.5,
  },
  storeAddress: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
  },
  storePhone: {
    fontSize: 11,
    color: '#6B7280',
  },
  dashedLine: {
    height: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    marginVertical: 12,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  metaLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  metaValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
  },
  itemsSection: {
    marginVertical: 4,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
  },
  itemPrice: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 1,
  },
  itemSubtotal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  calcLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
  calcValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
    paddingVertical: 6,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '900',
    color: '#111827',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '900',
    color: '#059669',
  },
  changeLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  changeValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#059669',
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 11,
    color: '#9CA3AF',
    lineHeight: 16,
    fontStyle: 'italic',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  shareButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  shareButtonText: {
    color: '#059669',
    fontSize: 14,
    fontWeight: '700',
  },
  doneButton: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    elevation: 2,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
