import { Product } from '../types/Product';
import { ProductDetail } from '../types/ProductDetail';
import { Category } from './categories';
import { SortType } from './sort';

const BRAND_NEW_LIMIT = 21;
const HOT_PRICES_LIMIT = 20;
const SUGGESTED_LIMIT = 10;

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

export const getSortedProducts = (
  products: Product[],
  sort: SortType,
): Product[] => {
  const sorted = [...products];

  switch (sort) {
    case 'age':
      return sorted.sort((a, b) => b.year - a.year);
    case 'title':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'price':
      return sorted.sort((a, b) => a.price - b.price);
    default:
      return sorted;
  }
};

export const getPaginatedProducts = (
  products: Product[],
  page: number,
  perPage: number,
): Product[] => {
  const start = (page - 1) * perPage;
  const end = perPage * page;

  return [...products].slice(start, end);
};

export const getSuggestedProducts = (
  products: Product[],
  product: ProductDetail,
): Product[] => {
  return [...products]
    .filter(x => x.category === product.category)
    .filter(item => item.itemId !== product.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, SUGGESTED_LIMIT);
};
