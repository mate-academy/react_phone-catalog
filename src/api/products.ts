import { get } from './client';
import type { Product } from '../types/Product';

export const getProducts = () => {
  return get<Product[]>('/products.json');
};

export const getSuggestedProducts = async (
  currentItemId: string,
  count = 4,
) => {
  const products = await getProducts();
  const pool = products.filter(product => product.itemId !== currentItemId);

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));

    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, count);
};
