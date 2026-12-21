/**
 * Static bundled product image map (offline-first).
 * Metro bundler requires static string paths inside require().
 */
export const LOCAL_PRODUCT_IMAGES = {
  drink_01: require('../../assets/products/drink_01.jpg'),
  drink_02: require('../../assets/products/drink_02.jpg'),
  drink_03: require('../../assets/products/drink_03.jpg'),
  drink_04: require('../../assets/products/drink_04.jpg'),
  drink_05: require('../../assets/products/drink_05.jpg'),
  drink_06: require('../../assets/products/drink_06.jpg'),
  drink_07: require('../../assets/products/drink_07.jpg'),
  drink_08: require('../../assets/products/drink_08.jpg'),
  drink_09: require('../../assets/products/drink_09.jpg'),
  drink_10: require('../../assets/products/drink_10.jpg'),
  drink_11: require('../../assets/products/drink_11.jpg'),
  drink_12: require('../../assets/products/drink_12.jpg'),
  drink_13: require('../../assets/products/drink_13.jpg'),
  drink_14: require('../../assets/products/drink_14.jpg'),
  drink_15: require('../../assets/products/drink_15.jpg'),
  drink_16: require('../../assets/products/drink_16.jpg'),
  drink_17: require('../../assets/products/drink_17.jpg'),
  sem_01: require('../../assets/products/sem_01.jpg'),
  sem_02: require('../../assets/products/sem_02.jpg'),
  sem_03: require('../../assets/products/sem_03.jpg'),
  sem_04: require('../../assets/products/sem_04.jpg'),
  food_01: require('../../assets/products/food_01.jpg'),
  food_02: require('../../assets/products/food_02.jpg'),
  home_01: require('../../assets/products/home_01.jpg'),
  home_02: require('../../assets/products/home_02.jpg'),
  bumbu_01: require('../../assets/products/bumbu_01.jpg'),
};

export const FULL_BLEED_IMAGE_IDS = new Set(['sem_01', 'sem_04']);

export const getLocalProductImage = (productId) => {
  if (!productId) return null;
  return LOCAL_PRODUCT_IMAGES[productId] || null;
};
