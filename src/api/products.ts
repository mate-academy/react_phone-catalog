import type { Product, ProductDetails } from '../types/types';

export const getProducts = () => {
  return fetch('/api/products.json').then(response => {
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    return response.json() as Promise<Product[]>;
  });
};

export async function getProductById(
  itemId: string,
): Promise<ProductDetails | null> {
  const products = await getProducts();
  const cardProduct = products.find(product => product.itemId === itemId);

  if (!cardProduct) {
    return null;
  }

  const response = await fetch(`/api/${cardProduct.category}.json`);

  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }

  const details = (await response.json()) as ProductDetails[];

  return details.find(product => product.id === itemId) ?? null;
}
