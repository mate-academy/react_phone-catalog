import { Product } from '../types/Product';
import { ProductDetails } from '../types/ProductDetails';

export const getProducts = (): Promise<Product[]> => {
  return fetch(`${import.meta.env.BASE_URL}api/products.json`).then(
    response => {
      if (!response.ok) {
        throw new Error('Failed to load products');
      }

      return response.json();
    },
  );
};

export const getCategoryDetails = (
  category: Product['category'],
): Promise<ProductDetails[]> =>
  fetch(`${import.meta.env.BASE_URL}api/${category}.json`).then(response => {
    if (!response.ok) {
      throw new Error('Failed to load product details');
    }

    return response.json();
  });
