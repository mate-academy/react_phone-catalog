import { Product } from '../types/Product';

const BASE_URL = './api';

export const getProducts = (): Promise<Product[]> => {
  return fetch(`${BASE_URL}/products.json`).then(response => {
    if (!response.ok) {
      throw new Error();
    }

    return response.json();
  });
};
