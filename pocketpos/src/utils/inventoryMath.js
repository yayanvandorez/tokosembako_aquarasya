import { SAW_WEIGHTS } from './constants.js';

/**
 * Pure inventory math helpers for Reorder Point (ROP) and
 * Simple Additive Weighting (SAW) restock prioritization.
 */

const toNonNegativeNumber = (value, fallback = 0) => {
  const n = Number(value);
  return isNaN(n) || n < 0 ? fallback : n;
};

/**
 * Calculates Reorder Point (ROP):
 *   ROP = (averageDailyDemand * leadTimeDays) + safetyStock
 */
export const calculateROP = (product) => {
  const d = toNonNegativeNumber(product?.avgDailyDemand, 0);
  const L = toNonNegativeNumber(product?.leadTimeDays, 0);
  const SS = toNonNegativeNumber(product?.safetyStock, 0);
  return Math.round(d * L + SS);
};

/**
 * Determines stock status based on ROP & safety stock.
 */
export const getRestockStatus = (product) => {
  const stock = toNonNegativeNumber(product?.stock, 0);
  const ss = toNonNegativeNumber(product?.safetyStock, 0);
  const rop = calculateROP(product);

  if (stock <= ss || stock <= 0) {
    return 'Kritis';
  }
  if (stock <= rop) {
    return 'Perlu Restok';
  }
  return 'Aman';
};

/**
 * Computes SAW preference scores and restock ranking for an array of products.
 *
 * Criteria:
 *  - C1 (benefit, w=0.40): gap = max(0, ROP - stock)       -> r1 = gap / maxGap
 *  - C2 (benefit, w=0.30): avgDailyDemand (d)              -> r2 = d / maxD
 *  - C3 (benefit, w=0.20): leadTimeDays (L)                -> r3 = L / maxL
 *  - C4 (cost,    w=0.10): price                           -> r4 = minPrice / price
 */
export const calculateSAWRanking = (products = [], weights = SAW_WEIGHTS) => {
  if (!Array.isArray(products) || products.length === 0) {
    return [];
  }

  const prepared = products.map((product) => {
    const stock = toNonNegativeNumber(product.stock, 0);
    const d = toNonNegativeNumber(product.avgDailyDemand, 0);
    const L = toNonNegativeNumber(product.leadTimeDays, 0);
    const SS = toNonNegativeNumber(product.safetyStock, 0);
    const price = toNonNegativeNumber(product.price, 0);
    const rop = calculateROP({ avgDailyDemand: d, leadTimeDays: L, safetyStock: SS });
    const gap = Math.max(0, rop - stock);
    const restockStatus = getRestockStatus({ stock, avgDailyDemand: d, leadTimeDays: L, safetyStock: SS });
    return {
      ...product,
      stock,
      price,
      avgDailyDemand: d,
      leadTimeDays: L,
      safetyStock: SS,
      rop,
      gap,
      restockStatus,
      needsRestock: stock <= rop,
    };
  });

  const maxGap = Math.max(...prepared.map((p) => p.gap), 0);
  const maxD = Math.max(...prepared.map((p) => p.avgDailyDemand), 0);
  const maxL = Math.max(...prepared.map((p) => p.leadTimeDays), 0);
  const positivePrices = prepared.map((p) => p.price).filter((v) => v > 0);
  const minPrice = positivePrices.length > 0 ? Math.min(...positivePrices) : 0;

  const scored = prepared.map((p) => {
    const r1 = maxGap > 0 ? p.gap / maxGap : 0;
    const r2 = maxD > 0 ? p.avgDailyDemand / maxD : 0;
    const r3 = maxL > 0 ? p.leadTimeDays / maxL : 0;
    const r4 = minPrice > 0 && p.price > 0 ? minPrice / p.price : 0;

    const rawSaw =
      weights.gap * r1 +
      weights.demand * r2 +
      weights.leadTime * r3 +
      weights.price * r4;

    return {
      ...p,
      normalized: {
        r1: Number(r1.toFixed(4)),
        r2: Number(r2.toFixed(4)),
        r3: Number(r3.toFixed(4)),
        r4: Number(r4.toFixed(4)),
      },
      sawScore: Number(rawSaw.toFixed(4)),
    };
  });

  scored.sort((a, b) => {
    if (b.sawScore !== a.sawScore) return b.sawScore - a.sawScore;
    if (b.gap !== a.gap) return b.gap - a.gap;
    return a.name.localeCompare(b.name);
  });

  return scored.map((item, idx) => ({
    ...item,
    rank: idx + 1,
  }));
};
