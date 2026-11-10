import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatRupiah } from '../utils/formatters';

export const CartItemCard = ({ item, onIncrease, onDecrease, onRemove }) => {
  const { product, quantity, subtotal } = item;
  const isMaxStock = quantity >= product.stock;

  return (
    <View style={styles.card}>
      <View style={styles.infoCol}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.unitPrice}>
          {formatRupiah(product.price)} / item
        </Text>
        <Text style={styles.subtotal}>{formatRupiah(subtotal)}</Text>
      </View>

      <View style={styles.actionCol}>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={onRemove}
          activeOpacity={0.7}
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
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  infoCol: {
    flex: 1,
    paddingRight: 10,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  unitPrice: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  subtotal: {
    fontSize: 14,
    fontWeight: '800',
    color: '#059669',
    marginTop: 4,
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
    marginHorizontal: 12,
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
    minWidth: 18,
    textAlign: 'center',
  },
});

