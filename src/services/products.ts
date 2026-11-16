import { Product } from '../types/Product';

const API_URL = `${import.meta.env.BASE_URL}api/products.json`;

export function getProducts(): Promise<Product[]> {
  return fetch(API_URL).then(response => {
    if (response.ok) {
      return response.json();
    }

    throw new Error('Failed to fetch products');
  });
}
