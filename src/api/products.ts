import type { Product, ProductDetails } from '../types/types';
import { getAssetUrl } from '../utils/getAssetUrl';

type ProductData = Omit<ProductDetails, 'catalogProduct'>;

export const getProducts = () => {
  return fetch(getAssetUrl('api/products.json')).then(response => {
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

  const response = await fetch(getAssetUrl(`api/${cardProduct.category}.json`));

  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }

  const details = (await response.json()) as ProductData[];

  const product = details.find(item => item.id === itemId);

  return product ? { ...product, catalogProduct: cardProduct } : null;
}

export async function getSuggestedProducts(
  namespaceId: string,
  count = 12,
): Promise<Product[]> {
  const products = await getProducts();

  return products
    .filter(product => !product.itemId.startsWith(`${namespaceId}-`))
    .map(product => ({ product, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .slice(0, count)
    .map(({ product }) => product);
}
