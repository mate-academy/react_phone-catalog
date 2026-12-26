import type { Product } from '../types';

export const getProducts = (): Promise<Product[]> => {
  return fetch('./api/products.json').then(response => {
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    return response.json();
  });
};

// Використовуємо у сторінці товару для показу схожих товарів
export const getSuggestedProducts = async (
  currentProductId: string,
): Promise<Product[]> => {
  const products = await getProducts();

  return products
    .filter(product => product.itemId !== currentProductId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);
};
