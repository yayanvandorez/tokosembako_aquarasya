import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { isValidHttpUrl } from '../utils/formatters';
import {
  getLocalProductImage,
  FULL_BLEED_IMAGE_IDS,
} from '../utils/productImages';

const CATEGORY_DEFAULTS = {
  Minuman: { icon: 'bottle-soda-outline', color: '#0284C7', accentColor: '#E0F2FE' },
  Sembako: { icon: 'rice', color: '#15803D', accentColor: '#DCFCE7' },
  'Makanan & Snack': { icon: 'noodles', color: '#DC2626', accentColor: '#FEE2E2' },
  'Kebutuhan Rumah': { icon: 'spray-bottle', color: '#2563EB', accentColor: '#DBEAFE' },
  'Bumbu Dapur': { icon: 'shaker-outline', color: '#4B5563', accentColor: '#F3F4F6' },
};

/**
 * Renders a product visual in priority order:
 * 1. Custom valid remote imageUrl (if provided and loads cleanly)
 * 2. Bundled offline-first local product photo from assets/products/
 * 3. Tailored MaterialCommunityIcons graphic card (fallback for new custom products)
 */
export const ProductVisual = ({ product, compact = false }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [product?.imageUrl]);

  const hasValidUrl = isValidHttpUrl(product?.imageUrl) && !imageError;

  if (hasValidUrl) {
    return (
      <Image
        source={{ uri: product.imageUrl.trim() }}
        style={styles.fullImage}
        onError={() => setImageError(true)}
        resizeMode="cover"
      />
    );
  }

  const localSource = getLocalProductImage(product?.id);
  if (localSource) {
    const isFullBleed = FULL_BLEED_IMAGE_IDS.has(product?.id);
    if (isFullBleed) {
      return (
        <Image
          source={localSource}
          style={styles.fullImage}
          resizeMode="cover"
        />
      );
    }

    return (
      <View style={[styles.photoWrap, compact && styles.photoWrapCompact]}>
        <Image
          source={localSource}
          style={styles.containedImage}
          resizeMode="contain"
        />
      </View>
    );
  }

  const fallback =
    CATEGORY_DEFAULTS[product?.category] || {
      icon: 'basket-outline',
      color: '#059669',
      accentColor: '#D1FAE5',
    };

  const iconName = product?.icon || fallback.icon;
  const primaryColor = product?.color || fallback.color;
  const accentColor = product?.accentColor || fallback.accentColor;

  if (compact) {
    return (
      <View style={[styles.compactContainer, { backgroundColor: accentColor }]}>
        <MaterialCommunityIcons name={iconName} size={26} color={primaryColor} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: accentColor }]}>
      <View style={[styles.decorCircleLarge, { backgroundColor: primaryColor }]} />
      <View style={[styles.decorCircleSmall, { backgroundColor: primaryColor }]} />

      <View style={[styles.iconBadge, { backgroundColor: primaryColor }]}>
        <MaterialCommunityIcons name={iconName} size={34} color="#FFFFFF" />
      </View>

      {product?.unit ? (
        <View style={[styles.unitPill, { borderColor: primaryColor }]}>
          <Text style={[styles.unitText, { color: primaryColor }]} numberOfLines={1}>
            {product.unit}
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  fullImage: {
    width: '100%',
    height: '100%',
  },
  photoWrap: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoWrapCompact: {
    padding: 2,
  },
  containedImage: {
    width: '100%',
    height: '100%',
  },
  compactContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    paddingTop: 14,
  },
  decorCircleLarge: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    opacity: 0.08,
    top: -30,
    right: -25,
  },
  decorCircleSmall: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    opacity: 0.08,
    bottom: -24,
    left: -18,
  },
  iconBadge: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  unitPill: {
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    maxWidth: '85%',
  },
  unitText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
});
