import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  PRODUCTS: '@kelontong_products_v3',
  TRANSACTIONS: '@kelontong_transactions_v1',
};

export const INITIAL_PRODUCTS = [
  // --- ANEKA AIR MINERAL & MINUMAN KEMASAN ---
  {
    id: 'drink_01',
    name: 'Aqua Botol Sedang 600ml',
    category: 'Minuman',
    price: 3500,
    stock: 80,
    imageUrl: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?w=400&q=80',
    color: '#3498DB',
  },
  {
    id: 'drink_02',
    name: 'Aqua Botol Besar 1500ml (1.5L)',
    category: 'Minuman',
    price: 6500,
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1616118132534-381148898bb4?w=400&q=80',
    color: '#2980B9',
  },
  {
    id: 'drink_03',
    name: 'Aqua Gelas 220ml (1 Dus / 48 cup)',
    category: 'Minuman',
    price: 33000,
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400&q=80',
    color: '#1ABC9C',
  },
  {
    id: 'drink_04',
    name: 'Aqua Galon 19L (Refill / Isi Ulang)',
    category: 'Minuman',
    price: 20000,
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&q=80',
    color: '#2471A3',
  },
  {
    id: 'drink_05',
    name: 'Le Minerale Botol 600ml',
    category: 'Minuman',
    price: 3500,
    stock: 75,
    imageUrl: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400&q=80',
    color: '#16A085',
  },
  {
    id: 'drink_06',
    name: 'Le Minerale Botol Besar 1500ml',
    category: 'Minuman',
    price: 6500,
    stock: 45,
    imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=80',
    color: '#117A65',
  },
  {
    id: 'drink_07',
    name: 'Cleo Air Murni Botol 550ml',
    category: 'Minuman',
    price: 3000,
    stock: 60,
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
    color: '#E67E22',
  },
  {
    id: 'drink_08',
    name: 'Pocari Sweat Botol 500ml',
    category: 'Minuman',
    price: 7500,
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80',
    color: '#2980B9',
  },
  {
    id: 'drink_09',
    name: 'Larutan Cap Kaki Tiga 320ml',
    category: 'Minuman',
    price: 7000,
    stock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80',
    color: '#27AE60',
  },
  {
    id: 'drink_10',
    name: 'You C1000 Vitamin Orange 140ml',
    category: 'Minuman',
    price: 7500,
    stock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80',
    color: '#D35400',
  },
  {
    id: 'drink_11',
    name: 'Teh Pucuk Harum 350ml',
    category: 'Minuman',
    price: 4000,
    stock: 90,
    imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
    color: '#7D6608',
  },
  {
    id: 'drink_12',
    name: 'Teh Botol Sosro Kotak 250ml',
    category: 'Minuman',
    price: 3500,
    stock: 65,
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&q=80',
    color: '#935116',
  },
  {
    id: 'drink_13',
    name: 'Susu Bear Brand Steril 189ml',
    category: 'Minuman',
    price: 10500,
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80',
    color: '#7F8C8D',
  },
  {
    id: 'drink_14',
    name: 'Ultra Milk Cokelat 250ml',
    category: 'Minuman',
    price: 6000,
    stock: 45,
    imageUrl: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=400&q=80',
    color: '#6E2C00',
  },
  {
    id: 'drink_15',
    name: 'Kopi Kapal Api Spesial Mix (10 Sachet)',
    category: 'Minuman',
    price: 14500,
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80',
    color: '#8E44AD',
  },
  {
    id: 'drink_16',
    name: 'Teh Celup Sariwangi (Isi 25)',
    category: 'Minuman',
    price: 7500,
    stock: 45,
    imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400&q=80',
    color: '#16A085',
  },
  {
    id: 'drink_17',
    name: 'Susu Kental Manis Frisian Flag',
    category: 'Minuman',
    price: 13000,
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?w=400&q=80',
    color: '#2980B9',
  },

  // --- SEMBAKO ---
  {
    id: 'sem_01',
    name: 'Beras Pandan Wangi 5kg',
    category: 'Sembako',
    price: 72000,
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
    color: '#27AE60',
  },
  {
    id: 'sem_02',
    name: 'Minyak Goreng Sania 2L',
    category: 'Sembako',
    price: 36000,
    stock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
    color: '#F39C12',
  },
  {
    id: 'sem_03',
    name: 'Gula Pasir Gulaku 1kg',
    category: 'Sembako',
    price: 18000,
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=400&q=80',
    color: '#3498DB',
  },
  {
    id: 'sem_04',
    name: 'Telur Ayam Negeri (1kg)',
    category: 'Sembako',
    price: 28000,
    stock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&q=80',
    color: '#E67E22',
  },

  // --- MAKANAN & SNACK ---
  {
    id: 'food_01',
    name: 'Indomie Goreng Spesial',
    category: 'Makanan & Snack',
    price: 3500,
    stock: 120,
    imageUrl: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&q=80',
    color: '#C0392B',
  },
  {
    id: 'food_02',
    name: 'Indomie Kuah Soto Mie',
    category: 'Makanan & Snack',
    price: 3500,
    stock: 95,
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80',
    color: '#D35400',
  },

  // --- KEBUTUHAN RUMAH & BUMBU ---
  {
    id: 'home_01',
    name: 'Sabun Cuci Piring Sunlight 650ml',
    category: 'Kebutuhan Rumah',
    price: 15500,
    stock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&q=80',
    color: '#27AE60',
  },
  {
    id: 'home_02',
    name: 'Deterjen Rinso Anti Noda 770g',
    category: 'Kebutuhan Rumah',
    price: 22000,
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&q=80',
    color: '#2980B9',
  },
  {
    id: 'bumbu_01',
    name: 'Kecap Manis Bango 520ml',
    category: 'Bumbu Dapur',
    price: 24000,
    stock: 20,
    imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80',
    color: '#7F8C8D',
  },
];

export const loadStoredProducts = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (json !== null) {
      return JSON.parse(json);
    }
    await AsyncStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  } catch (error) {
    console.error('Error loading products from storage:', error);
    return INITIAL_PRODUCTS;
  }
};

export const saveStoredProducts = async (products) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  } catch (error) {
    console.error('Error saving products to storage:', error);
  }
};

export const loadStoredTransactions = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    return json !== null ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error loading transactions from storage:', error);
    return [];
  }
};

export const saveStoredTransactions = async (transactions) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions to storage:', error);
  }
};
