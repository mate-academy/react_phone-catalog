import { Product } from '../types/Product';
import { ProductDetail } from '../types/ProductDetail';
import { Category } from '../utils/categories';

const API_URL = `${import.meta.env.BASE_URL}api/products.json`;
const API_URL_DETAIL = `${import.meta.env.BASE_URL}api/`;

export function getProducts(): Promise<Product[]> {
  return fetch(API_URL).then(response => {
    if (response.ok) {
      return response.json();
    }

    throw new Error('Failed to fetch products');
  });
}

export async function getProductDetails(
  category: Category,
  productId: string,
): Promise<ProductDetail | undefined> {
  const response = await fetch(`${API_URL_DETAIL}${category}.json`);

  if (!response.ok) {
    throw new Error('Failed to fetch product details');
  }

  const items: ProductDetail[] = await response.json();

  return items.find(item => item.id === productId);
}
