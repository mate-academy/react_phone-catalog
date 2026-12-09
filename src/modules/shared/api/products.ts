import { Category, Product, ProductDetails } from '../types';

const API_URL = './api';
const DELAY = 300;

const cache = new Map<string, Promise<unknown>>();

function wait(delay: number) {
  return new Promise(resolve => {
    setTimeout(resolve, delay);
  });
}

function request<T>(fileName: string): Promise<T> {
  const cached = cache.get(fileName);

  if (cached) {
    return cached as Promise<T>;
  }

  const promise = wait(DELAY)
    .then(() => fetch(`${API_URL}/${fileName}`))
    .then(response => {
      if (!response.ok) {
        throw new Error(`Failed to load ${fileName}`);
      }

      return response.json() as Promise<T>;
    })
    .catch(error => {
      cache.delete(fileName);
      throw error;
    });

  cache.set(fileName, promise);

  return promise;
}

export const getProducts = () => request<Product[]>('products.json');

export const getProductsByCategory = (category: Category) => {
  return getProducts().then(products =>
    products.filter(product => product.category === category),
  );
};

export const getCategoryDetails = (category: Category) => {
  return request<ProductDetails[]>(`${category}.json`);
};

export const getProductDetails = async (
  productId: string,
): Promise<ProductDetails | null> => {
  const products = await getProducts();
  const product = products.find(item => item.itemId === productId);

  if (!product) {
    return null;
  }

  const details = await getCategoryDetails(product.category);

  return details.find(item => item.id === productId) || null;
};

export const getSuggestedProducts = async (
  excludedId: string,
  count = 12,
): Promise<Product[]> => {
  const products = await getProducts();
  const shuffled = products
    .filter(product => product.itemId !== excludedId)
    .map(product => ({ product, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ product }) => product);

  return shuffled.slice(0, count);
};
