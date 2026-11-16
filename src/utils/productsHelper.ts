import { Product } from '../types/Product';
const BRAND_NEW_LIMIT = 21;

export const getBrandNewProducts = (products: Product[]): Product[] => {
  const result = [...products].sort((a, b) => b.year - a.year);

  return result.slice(0, BRAND_NEW_LIMIT);
};
