import { Category, Product, ProductDetails } from '../types/Product';

const BASE = import.meta.env.BASE_URL;

export const assetUrl = (path: string) => `${BASE}${path.replace(/^\//, '')}`;

const cache: Record<string, Promise<unknown>> = {};

function getJson<T>(file: string): Promise<T> {
  if (!cache[file]) {
    cache[file] = fetch(assetUrl(`api/${file}.json`))
      .then(response => {
        if (!response.ok) {
          throw new Error(`Failed to load ${file}`);
        }

        return response.json();
      })
      .catch(error => {
        delete cache[file];
        throw error;
      });
  }

  return cache[file] as Promise<T>;
}

export const getProducts = () => getJson<Product[]>('products');

export const getProductsByCategory = (category: Category) =>
  getProducts().then(products =>
    products.filter(product => product.category === category),
  );

export const getProductDetails = async (itemId: string) => {
  const products = await getProducts();
  const product = products.find(item => item.itemId === itemId);

  if (!product) {
    return null;
  }

  const details = await getJson<ProductDetails[]>(product.category);
  const item = details.find(detail => detail.id === itemId);

  return item ? { product, details: item } : null;
};

export const getCategoryDetails = (category: Category) =>
  getJson<ProductDetails[]>(category);

export const getSuggestedProducts = async (excludeItemId: string) => {
  const products = await getProducts();

  return products
    .filter(product => product.itemId !== excludeItemId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);
};

export const getNewestProducts = (products: Product[]) =>
  [...products].sort((a, b) => b.year - a.year || b.price - a.price);

export const getHotPriceProducts = (products: Product[]) =>
  [...products].sort((a, b) => b.fullPrice - b.price - (a.fullPrice - a.price));
