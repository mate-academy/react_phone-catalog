import { Product, SortType } from '../types';

export function sortProducts(products: Product[], sortType: SortType) {
  return [...products].sort((a, b) => {
    switch (sortType) {
      case SortType.Alphabetically:
        return a.name.localeCompare(b.name);

      case SortType.Cheapest:
        return a.price - b.price;

      case SortType.Newest:
      default:
        return b.year - a.year || b.price - a.price;
    }
  });
}
