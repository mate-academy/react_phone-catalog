import { Sort } from '../constants/SortOptions';
import { Product } from '../types/Product';

export const getDiscount = (product: Product) => {
  return product.fullPrice - product.price;
};

export const getHotPrices = (products: Product[]) => {
  return products
    .filter(product => getDiscount(product))
    .sort((a, b) => getDiscount(b) - getDiscount(a));
};

export const getBrandNew = (products: Product[]) => {
  return [...products].sort((a, b) => b.year - a.year);
};

export const sortBy = (productsToSort: Product[], sortOption: Sort) => {
  switch (sortOption) {
    case 'title':
      return [...productsToSort].sort((a, b) => a.name.localeCompare(b.name));
    case 'price':
      return [...productsToSort].sort((a, b) => a.price - b.price);
    default:
      return [...productsToSort].sort((a, b) => b.year - a.year);
  }
};
