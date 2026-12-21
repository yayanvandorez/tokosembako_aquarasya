import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Switch,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useTransactions } from '../context/TransactionContext';
import { useAuth } from '../context/AuthContext';
import { CartItemCard } from '../components/CartItemCard';
import { Header } from '../components/Header';
import { formatRupiah, generateInvoiceNumber } from '../utils/formatters';
import { QUICK_CASH_AMOUNTS, STORE_INFO } from '../utils/constants';
import { showAlert, showConfirm } from '../utils/dialog';

export const CartScreen = ({ navigation }) => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    validateCartForCheckout,
    clearCart,
    getSubtotal,
    getTaxAmount,
    getTotalPrice,
    isTaxEnabled,
    setIsTaxEnabled,
  } = useCart();

  const { reduceStockForOrder } = useProducts();
  const { transactions, addTransaction } = useTransactions();
  const { user } = useAuth();

  const [cashPaidInput, setCashPaidInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = getSubtotal();
  const tax = getTaxAmount();
  const grandTotal = getTotalPrice();

  const cashPaid = Number(cashPaidInput) || 0;
  const change = cashPaid - grandTotal;
  const isCashSufficient = cashPaid >= grandTotal && grandTotal > 0;

  const handleQuickCash = (amount) => {
    setCashPaidInput(String(amount));
  };

  const handleQuantityChange = (productId, nextQty) => {
    const res = updateQuantity(productId, nextQty);
    if (!res.success && res.message) {
      showAlert('Batas Stok', res.message);
    }
  };

  const handleCheckout = async () => {
    if (isSubmitting) return;

    const validation = validateCartForCheckout();
    if (!validation.ok) {
      showAlert('Transaksi Belum Valid', validation.message);
      return;
    }

    if (!isCashSufficient) {
      showAlert(
        'Uang Pembayaran Kurang',
        `Nominal tunai kurang ${formatRupiah(Math.abs(change))}`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const existingIds = transactions.map((tx) => tx.id);
      const invoiceNumber = generateInvoiceNumber(existingIds);
      const txPayload = {
        id: invoiceNumber,
        timestamp: new Date().toISOString(),
        items: cartItems.map((c) => ({
          productId: c.product.id,
          name: c.product.name,
          unit: c.product.unit || 'Pcs',
          price: c.product.price,
          quantity: c.quantity,
          subtotal: c.subtotal,
        })),
        subtotal,
        tax,
        totalAmount: grandTotal,
        cashPaid,
        change,
        cashier: user?.name || STORE_INFO.cashier,
      };

      const stockResult = await reduceStockForOrder(cartItems);
      if (!stockResult.ok) {
        showAlert('Gagal Menyimpan Stok', stockResult.error);
        return;
      }

      const txResult = await addTransaction(txPayload);
      if (!txResult.ok) {
        showAlert('Gagal Menyimpan Transaksi', txResult.error);
        return;
      }

      clearCart();
      setCashPaidInput('');

      navigation.navigate('Receipt', {
        transaction: txResult.transaction || txPayload,
        fromHistory: false,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearConfirm = () => {
    if (cartItems.length === 0) return;
    showConfirm(
      'Kosongkan Keranjang',
      'Apakah Anda yakin ingin membatalkan semua barang di keranjang?',
      () => {
        clearCart();
        setCashPaidInput('');
      },
      { confirmText: 'Ya, Kosongkan', destructive: true }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Header
          title="Keranjang Belanja"
          rightElement={
            cartItems.length > 0 ? (
              <TouchableOpacity onPress={handleClearConfirm} activeOpacity={0.7}>
                <Text style={styles.clearText}>Kosongkan</Text>
              </TouchableOpacity>
            ) : null
          }
        />

        {cartItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={64} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>Keranjang Masih Kosong</Text>
            <Text style={styles.emptySubtitle}>
              Pilih barang dari tab Kasir untuk menambahkan belanjaan
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => navigation.navigate('Kasir')}
            >
              <Text style={styles.browseButtonText}>Mulai Belanja</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* List of Cart Items */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Item Belanjaan ({cartItems.length})
              </Text>
              {cartItems.map((item) => (
                <CartItemCard
                  key={item.product.id}
                  item={item}
                  onIncrease={() =>
                    handleQuantityChange(item.product.id, item.quantity + 1)
                  }
                  onDecrease={() =>
                    handleQuantityChange(item.product.id, item.quantity - 1)
                  }
                  onRemove={() => removeFromCart(item.product.id)}
                />
              ))}
            </View>

            {/* Price Calculations */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>{formatRupiah(subtotal)}</Text>
              </View>

              <View style={styles.summaryRow}>
                <View style={styles.taxToggleRow}>
                  <Text style={styles.summaryLabel}>PPN (10%)</Text>
                  <Switch
                    value={isTaxEnabled}
                    onValueChange={setIsTaxEnabled}
                    trackColor={{ false: '#E5E7EB', true: '#10B981' }}
                    thumbColor="#FFFFFF"
                    style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                  />
                </View>
                <Text style={styles.summaryValue}>{formatRupiah(tax)}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total Pembayaran</Text>
                <Text style={styles.totalValue}>{formatRupiah(grandTotal)}</Text>
              </View>
            </View>

            {/* Payment Section */}
            <View style={styles.paymentCard}>
              <Text style={styles.sectionTitle}>Pembayaran Tunai</Text>

              {/* Quick Cash Buttons */}
              <View style={styles.quickCashGrid}>
                <TouchableOpacity
                  style={styles.quickCashButton}
                  onPress={() => handleQuickCash(grandTotal)}
                >
                  <Text style={styles.quickCashText}>Uang Pas</Text>
                </TouchableOpacity>

                {QUICK_CASH_AMOUNTS.map((amt) => (
                  <TouchableOpacity
                    key={amt}
                    style={styles.quickCashButton}
                    onPress={() => handleQuickCash(amt)}
                  >
                    <Text style={styles.quickCashText}>{formatRupiah(amt)}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Cash Input */}
              <View style={styles.cashInputRow}>
                <Text style={styles.cashInputPrefix}>Rp</Text>
                <TextInput
                  style={styles.cashInput}
                  placeholder="0"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="number-pad"
                  maxLength={12}
                  value={cashPaidInput}
                  onChangeText={(text) =>
                    setCashPaidInput(text.replace(/[^0-9]/g, ''))
                  }
                />
              </View>

              {/* Change Calculation Box */}
              {cashPaid > 0 ? (
                <View
                  style={[
                    styles.changeBox,
                    isCashSufficient
                      ? styles.changeBoxSuccess
                      : styles.changeBoxWarning,
                  ]}
                >
                  <Text style={styles.changeLabel}>
                    {isCashSufficient ? 'Uang Kembalian:' : 'Uang Kurang:'}
                  </Text>
                  <Text
                    style={[
                      styles.changeValue,
                      isCashSufficient
                        ? styles.changeValueSuccess
                        : styles.changeValueWarning,
                    ]}
                  >
                    {formatRupiah(Math.abs(change))}
                  </Text>
                </View>
              ) : null}

              {/* Checkout Button */}
              <TouchableOpacity
                style={[
                  styles.checkoutButton,
                  (!isCashSufficient || isSubmitting) &&
                    styles.checkoutButtonDisabled,
                ]}
                disabled={!isCashSufficient || isSubmitting}
                onPress={handleCheckout}
                activeOpacity={0.8}
              >
                <Ionicons name="receipt-outline" size={20} color="#FFFFFF" />
                <Text style={styles.checkoutButtonText}>
                  {isSubmitting ? 'Memproses...' : 'Bayar & Cetak Struk'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  clearText: {
    fontSize: 14,
    color: '#EF4444',
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  browseButton: {
    marginTop: 20,
    backgroundColor: '#059669',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 10,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  taxToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '900',
    color: '#059669',
  },
  paymentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  quickCashGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  quickCashButton: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: '#F3F4F6',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  quickCashText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  cashInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 12,
  },
  cashInputPrefix: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6B7280',
    marginRight: 6,
  },
  cashInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  changeBox: {
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  changeBoxSuccess: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  changeBoxWarning: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  changeLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },
  changeValue: {
    fontSize: 16,
    fontWeight: '900',
  },
  changeValueSuccess: {
    color: '#059669',
  },
  changeValueWarning: {
    color: '#DC2626',
  },
  checkoutButton: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    elevation: 2,
  },
  checkoutButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
