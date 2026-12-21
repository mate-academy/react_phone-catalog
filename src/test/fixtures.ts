import type { Product } from '../types';

export const makeProduct = (overrides: Partial<Product> = {}): Product => ({
  itemId: 'apple-iphone-17-256gb-black',
  namespaceId: 'apple-iphone-17',
  category: 'phones',
  name: 'Apple iPhone 17 256GB Black',
  price: 799,
  fullPrice: 799,
  image: '/img/x.webp',
  year: 2025,
  capacity: '256GB',
  color: 'black',
  ...overrides,
});
