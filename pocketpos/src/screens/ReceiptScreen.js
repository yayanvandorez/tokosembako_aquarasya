import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { formatRupiah, formatDateTime } from '../utils/formatters';
import { STORE_INFO } from '../utils/constants';
import { showAlert } from '../utils/dialog';

export const ReceiptScreen = ({ route, navigation }) => {
  const { transaction, fromHistory = false } = route.params || {};

  if (!transaction) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#9CA3AF" />
          <Text style={styles.errorText}>Data transaksi tidak ditemukan.</Text>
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

  const buildReceiptText = () => {
    const itemsText = transaction.items
      .map(
        (item) =>
          `${item.name} (${item.quantity} ${item.unit || 'Pcs'}) = ${formatRupiah(item.subtotal)}`
      )
      .join('\n');

    return `================================
     ${STORE_INFO.receiptTitle}
================================
No. Nota: ${transaction.id}
Waktu   : ${formatDateTime(transaction.timestamp)}
Kasir   : ${transaction.cashier || STORE_INFO.cashier}
--------------------------------
${itemsText}
--------------------------------
Subtotal : ${formatRupiah(transaction.subtotal)}
PPN      : ${formatRupiah(transaction.tax || 0)}
TOTAL    : ${formatRupiah(transaction.totalAmount)}
Bayar    : ${formatRupiah(transaction.cashPaid)}
Kembali  : ${formatRupiah(transaction.change)}
================================
${STORE_INFO.footerNote}`;
  };

  const handleShareReceipt = async () => {
    const message = buildReceiptText();

    if (Platform.OS === 'web') {
      try {
        if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
          await navigator.share({
            title: `Struk Belanja ${transaction.id}`,
            text: message,
          });
          return;
        }
        if (
          typeof navigator !== 'undefined' &&
          navigator.clipboard &&
          typeof navigator.clipboard.writeText === 'function'
        ) {
          await navigator.clipboard.writeText(message);
          showAlert(
            'Struk Disalin',
            'Teks struk berhasil disalin ke clipboard. Anda bisa langsung menempelkannya (Ctrl+V) ke WhatsApp atau catatan.'
          );
          return;
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
      showAlert('Info Struk', 'Salin manual tidak didukung di browser ini.');
      return;
    }

    try {
      await Share.share({
        message,
        title: `Struk Belanja ${transaction.id}`,
      });
    } catch {
      showAlert('Info', 'Struk gagal dibagikan, namun tetap tersimpan di riwayat.');
    }
  };

  const handlePrintWeb = () => {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  const handlePrimaryAction = () => {
    if (fromHistory && navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('MainTabs', { screen: 'Kasir' });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Modal Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>
          {fromHistory ? 'Detail Nota Transaksi' : 'Struk Pembayaran'}
        </Text>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={handlePrimaryAction}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={22} color="#374151" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Icon (shown right after checkout) */}
        {!fromHistory ? (
          <View style={styles.successIconWrapper}>
            <View style={styles.successIconCircle}>
              <Ionicons name="checkmark" size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.successTitle}>Pembayaran Berhasil!</Text>
            <Text style={styles.successSubtitle}>
              Transaksi telah disimpan di riwayat
            </Text>
          </View>
        ) : null}

        {/* Receipt Paper Card */}
        <View style={styles.receiptCard}>
          <View style={styles.storeHeader}>
            <Text style={styles.storeName}>{STORE_INFO.receiptTitle}</Text>
            <Text style={styles.storeAddress}>{STORE_INFO.tagline}</Text>
            <Text style={styles.storeAddress}>{STORE_INFO.address}</Text>
            <Text style={styles.storePhone}>Telp: {STORE_INFO.phone}</Text>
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
            <Text style={styles.metaValue}>
              {transaction.cashier || STORE_INFO.cashier}
            </Text>
          </View>

          <View style={styles.dashedLine} />

          {/* Items List */}
          <View style={styles.itemsSection}>
            {transaction.items.map((item, idx) => (
              <View key={`${item.productId || item.name}-${idx}`} style={styles.itemRow}>
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>
                    {item.quantity} {item.unit || 'Pcs'} × {formatRupiah(item.price)}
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
          <Text style={styles.footerNote}>{STORE_INFO.footerNote}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShareReceipt}
            activeOpacity={0.8}
          >
            <Ionicons
              name={Platform.OS === 'web' ? 'copy-outline' : 'share-social-outline'}
              size={18}
              color="#059669"
            />
            <Text style={styles.shareButtonText}>
              {Platform.OS === 'web' ? 'Salin Struk' : 'Bagikan Struk'}
            </Text>
          </TouchableOpacity>

          {Platform.OS === 'web' ? (
            <TouchableOpacity
              style={styles.printButton}
              onPress={handlePrintWeb}
              activeOpacity={0.8}
            >
              <Ionicons name="print-outline" size={18} color="#1D4ED8" />
              <Text style={styles.printButtonText}>Cetak</Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            style={styles.doneButton}
            onPress={handlePrimaryAction}
            activeOpacity={0.8}
          >
            <Ionicons
              name={fromHistory ? 'arrow-back' : 'checkmark-done'}
              size={20}
              color="#FFFFFF"
            />
            <Text style={styles.doneButtonText}>
              {fromHistory ? 'Kembali ke Riwayat' : 'Transaksi Baru'}
            </Text>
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
  topBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    marginTop: 10,
    fontSize: 15,
    color: '#4B5563',
    fontWeight: '600',
  },
  backButton: {
    marginTop: 16,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#059669',
    borderRadius: 10,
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
    ...Platform.select({
      web: {
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)',
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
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
    textAlign: 'center',
  },
  storePhone: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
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
    gap: 8,
  },
  metaLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  metaValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    flexShrink: 1,
    textAlign: 'right',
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
    fontSize: 13,
    fontWeight: '700',
  },
  printButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 6,
  },
  printButtonText: {
    color: '#1D4ED8',
    fontSize: 13,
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
