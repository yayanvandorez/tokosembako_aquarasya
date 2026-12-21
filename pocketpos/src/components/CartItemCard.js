import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProductVisual } from './ProductVisual';
import { formatRupiah } from '../utils/formatters';

export const CartItemCard = ({ item, onIncrease, onDecrease, onRemove }) => {
  const { product, quantity, subtotal } = item;
  const isMaxStock = quantity >= product.stock;
  const isOverStock = quantity > product.stock;
  const unitLabel = product.unit || 'Pcs';

  return (
    <View style={[styles.card, isOverStock && styles.cardWarning]}>
      <View style={styles.thumbBox}>
        <ProductVisual product={product} compact />
      </View>

      <View style={styles.infoCol}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.priceUnitRow}>
          <Text style={styles.unitPrice}>
            {formatRupiah(product.price)} / {unitLabel}
          </Text>
          <View style={styles.unitBadge}>
            <Text style={styles.unitBadgeText}>{unitLabel}</Text>
          </View>
        </View>
        <View style={styles.bottomRow}>
          <Text style={styles.subtotal}>{formatRupiah(subtotal)}</Text>
          {isOverStock ? (
            <Text style={styles.stockWarning}>
              Stok sisa {product.stock} {unitLabel}!
            </Text>
          ) : isMaxStock ? (
            <Text style={styles.stockMax}>Maks. stok</Text>
          ) : null}
        </View>
      </View>

      <View style={styles.actionCol}>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={onRemove}
          activeOpacity={0.7}
          accessibilityLabel={`Hapus ${product.name}`}
        >
          <Ionicons name="trash-outline" size={18} color="#EF4444" />
        </TouchableOpacity>

        <View style={styles.counterRow}>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={onDecrease}
            activeOpacity={0.7}
          >
            <Ionicons name="remove" size={16} color="#374151" />
          </TouchableOpacity>

          <Text style={styles.quantityText}>{quantity}</Text>

          <TouchableOpacity
            style={[styles.counterButton, isMaxStock && styles.counterButtonDisabled]}
            onPress={onIncrease}
            disabled={isMaxStock}
            activeOpacity={0.7}
          >
            <Ionicons
              name="add"
              size={16}
              color={isMaxStock ? '#9CA3AF' : '#10B981'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    ...Platform.select({
      web: {
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 3,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  cardWarning: {
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
  },
  thumbBox: {
    width: 52,
    height: 52,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 10,
    backgroundColor: '#F3F4F6',
  },
  infoCol: {
    flex: 1,
    paddingRight: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  priceUnitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  unitPrice: {
    fontSize: 12,
    color: '#6B7280',
  },
  unitBadge: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  unitBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  subtotal: {
    fontSize: 14,
    fontWeight: '800',
    color: '#059669',
  },
  stockWarning: {
    fontSize: 10,
    fontWeight: '700',
    color: '#DC2626',
  },
  stockMax: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D97706',
  },
  actionCol: {
    alignItems: 'flex-end',
  },
  deleteButton: {
    padding: 4,
    marginBottom: 8,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 2,
  },
  counterButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  counterButtonDisabled: {
    backgroundColor: '#F3F4F6',
  },
  quantityText: {
    marginHorizontal: 10,
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
    minWidth: 18,
    textAlign: 'center',
  },
});
