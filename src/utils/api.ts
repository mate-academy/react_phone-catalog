import { Category } from '../types/Category';
import { Product } from '../types/Product';
import { ProductDetails } from '../types/ProductDetails';

const API_URL = './api';

function wait(delay: number) {
  return new Promise(resolve => setTimeout(resolve, delay));
}

export async function get<T>(url: string): Promise<T> {
  const fullURL = API_URL + url + '.json';

  return wait(300)
    .then(() => fetch(fullURL))
    .then(res => {
      if (!res.ok) {
        throw new Error('Unable to load');
      }

      return res.json();
    });
}

export const getProducts = () => get<Product[]>('/products');

type ProductCategory = Exclude<Category, 'favorites'>;

export function getProductDetailsByCategory(
  category: ProductCategory,
): Promise<ProductDetails[]> {
  return get<ProductDetails[]>(`/${category}`);
}

export function getSuggestedProducts(
  products: Product[],
  excludeId: string,
  count = 8,
): Product[] {
  const candidates = products.filter(product => product.itemId !== excludeId);

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  return candidates.slice(0, count);
}
