import { Product } from '../types/Product';
import { ProductDetails } from '../types/ProductDetails';

const BASE_URL = './api';

export const getProducts = (): Promise<Product[]> => {
  return fetch(`${BASE_URL}/products.json`).then(response => {
    if (!response.ok) {
      throw new Error();
    }

    return response.json();
  });
};

export const getProductDetails = async (
  itemId: string,
): Promise<{ product: Product; details: ProductDetails | null } | null> => {
  const products = await getProducts();
  const product = products.find(p => p.itemId === itemId);

  if (!product) {
    return null;
  }

  const response = await fetch(`${BASE_URL}/${product.category}.json`);

  if (!response.ok) {
    throw new Error();
  }

  const items: ProductDetails[] = await response.json();

  return {
    product,
    details: items.find(item => item.id === itemId) || null,
  };
};
