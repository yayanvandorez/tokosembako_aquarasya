import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { ProductVisual } from './ProductVisual';
import { formatRupiah } from '../utils/formatters';
import { getRestockStatus } from '../utils/inventoryMath';

export const ProductCard = ({ product, onPress, quantityInCart = 0 }) => {
  const isOutOfStock = product.stock <= 0;
  const isMaxed = quantityInCart >= product.stock && product.stock > 0;
  const restockStatus = getRestockStatus(product);
  const needsRestock = restockStatus !== 'Aman' && !isOutOfStock;

  return (
    <TouchableOpacity
      style={[styles.card, isOutOfStock && styles.cardDisabled]}
      onPress={onPress}
      activeOpacity={0.75}
      disabled={isOutOfStock}
    >
      <View style={styles.imageContainer}>
        <ProductVisual product={product} />

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText} numberOfLines={1}>
            {product.unit || product.category}
          </Text>
        </View>

        {isOutOfStock ? (
          <View style={styles.outOfStockBadge}>
            <Text style={styles.outOfStockText}>HABIS</Text>
          </View>
        ) : needsRestock ? (
          <View
            style={[
              styles.restockPill,
              restockStatus === 'Kritis' && styles.restockPillCritical,
            ]}
          >
            <Text style={styles.restockPillText}>
              {restockStatus === 'Kritis' ? 'KRITIS' : 'RESTOK'}
            </Text>
          </View>
        ) : null}

        {quantityInCart > 0 ? (
          <View style={[styles.cartBadge, isMaxed && styles.cartBadgeMax]}>
            <Text style={styles.cartBadgeText}>
              {quantityInCart}x{isMaxed ? ' (Maks)' : ''}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.price} numberOfLines={1}>
            {formatRupiah(product.price)}
          </Text>
          <View style={[styles.stockBox, needsRestock && styles.stockBoxLow]}>
            <Text style={[styles.stockText, needsRestock && styles.stockTextLow]}>
              Stok: {product.stock}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    ...Platform.select({
      web: {
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  cardDisabled: {
    opacity: 0.6,
  },
  imageContainer: {
    width: '100%',
    height: 132,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    position: 'relative',
  },
  categoryBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    maxWidth: '64%',
    backgroundColor: 'rgba(17, 24, 39, 0.76)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  outOfStockBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#DC2626',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  outOfStockText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  restockPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#D97706',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  restockPillCritical: {
    backgroundColor: '#DC2626',
  },
  restockPillText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
  },
  cartBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  cartBadgeMax: {
    backgroundColor: '#D97706',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  infoContainer: {
    padding: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
    minHeight: 36,
    lineHeight: 18,
  },
  priceRow: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  price: {
    fontSize: 13,
    fontWeight: '800',
    color: '#059669',
    flexShrink: 1,
  },
  stockBox: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  stockBoxLow: {
    backgroundColor: '#FEF3C7',
  },
  stockText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '600',
  },
  stockTextLow: {
    color: '#92400E',
    fontWeight: '700',
  },
});
