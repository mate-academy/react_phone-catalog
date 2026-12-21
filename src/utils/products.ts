import type { Product } from '../context/ShopContext';
import type { RawProduct } from '../types/product';

export const load = async <T>(path: string): Promise<T> => {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json() as Promise<T>;
};

export const normalizeProduct = (product: RawProduct): Product => ({
  ...product,
  price: product.priceDiscount ?? product.price ?? product.priceRegular ?? 0,
  fullPrice: product.priceRegular ?? product.fullPrice,
  image: product.images?.[0] ?? product.image,
});
