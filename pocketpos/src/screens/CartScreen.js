import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Switch,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useTransactions } from '../context/TransactionContext';
import { CartItemCard } from '../components/CartItemCard';
import { formatRupiah, generateInvoiceNumber } from '../utils/formatters';

export const CartScreen = ({ navigation }) => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    getSubtotal,
    getTaxAmount,
    getTotalPrice,
    isTaxEnabled,
    setIsTaxEnabled,
  } = useCart();

  const { reduceStockForOrder } = useProducts();
  const { addTransaction } = useTransactions();

  const [cashPaidInput, setCashPaidInput] = useState('');

  const subtotal = getSubtotal();
  const tax = getTaxAmount();
  const grandTotal = getTotalPrice();

  const cashPaid = Number(cashPaidInput) || 0;
  const change = cashPaid - grandTotal;
  const isCashSufficient = cashPaid >= grandTotal && grandTotal > 0;

  const handleQuickCash = (amount) => {
    setCashPaidInput(amount.toString());
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      Alert.alert('Keranjang Kosong', 'Silakan pilih barang terlebih dahulu.');
      return;
    }

    if (!isCashSufficient) {
      Alert.alert(
        'Uang Pembayaran Kurang',
        `Nominal tunai kurang ${formatRupiah(Math.abs(change))}`
      );
      return;
    }

    // 1. Prepare transaction record
    const invoiceNumber = generateInvoiceNumber();
    const newTx = {
      id: invoiceNumber,
      timestamp: new Date().toISOString(),
      items: cartItems.map((c) => ({
        productId: c.product.id,
        name: c.product.name,
        price: c.product.price,
        quantity: c.quantity,
        subtotal: c.subtotal,
      })),
      subtotal: subtotal,
      tax: tax,
      totalAmount: grandTotal,
      cashPaid: cashPaid,
      change: change,
      cashier: 'Kasir Utama',
    };

    // 2. Reduce stock & record transaction
    await reduceStockForOrder(cartItems);
    await addTransaction(newTx);

    // 3. Clear cart
    clearCart();
    setCashPaidInput('');

    // 4. Navigate to Receipt Modal / Screen
    navigation.navigate('Receipt', { transaction: newTx });
  };

  const handleClearConfirm = () => {
    if (cartItems.length === 0) return;
    Alert.alert(
      'Kosongkan Keranjang',
      'Apakah Anda yakin ingin membatalkan semua pesanan di keranjang?',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Ya, Kosongkan', style: 'destructive', onPress: clearCart },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Keranjang Pesanan</Text>
          {cartItems.length > 0 ? (
            <TouchableOpacity onPress={handleClearConfirm} activeOpacity={0.7}>
              <Text style={styles.clearText}>Kosongkan</Text>
            </TouchableOpacity>
          ) : null}
        </View>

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
          >
            {/* List of Cart Items */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Item Pesanan ({cartItems.length})
              </Text>
              {cartItems.map((item) => (
                <CartItemCard
                  key={item.product.id}
                  item={item}
                  onIncrease={() =>
                    updateQuantity(
                      item.product.id,
                      item.quantity + 1,
                      item.product.stock
                    )
                  }
                  onDecrease={() =>
                    updateQuantity(
                      item.product.id,
                      item.quantity - 1,
                      item.product.stock
                    )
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

                {[20000, 50000, 100000].map((amt) => (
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
                  keyboardType="numeric"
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
                  !isCashSufficient && styles.checkoutButtonDisabled,
                ]}
                disabled={!isCashSufficient}
                onPress={handleCheckout}
                activeOpacity={0.8}
              >
                <Ionicons name="receipt-outline" size={20} color="#FFFFFF" />
                <Text style={styles.checkoutButtonText}>
                  Bayar & Cetak Struk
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
    flex: 1,
    minWidth: '45%',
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

