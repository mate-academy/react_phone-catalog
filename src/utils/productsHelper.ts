import { Product } from '../types/Product';
import { Category } from './categories';
const BRAND_NEW_LIMIT = 21;
const HOT_PRICES_LIMIT = 20;

export const getBrandNewProducts = (products: Product[]): Product[] => {
  const result = [...products].sort((a, b) => b.year - a.year);

  return result.slice(0, BRAND_NEW_LIMIT);
};

export const getCategoryProducts = (
  products: Product[],
  category: Category,
): Product[] => {
  return products.filter(product => product.category === category);
};

export const getHotPriceProducts = (products: Product[]): Product[] => {
  const getDiscount = (product: Product) => product.fullPrice - product.price;
  const result = [...products].sort((a, b) => getDiscount(b) - getDiscount(a));

  return result.slice(0, HOT_PRICES_LIMIT);
};
