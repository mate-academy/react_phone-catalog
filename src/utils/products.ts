import { Product } from '../types/Product';

export type SortType = 'age' | 'title' | 'price';

export const SORT_OPTIONS: { value: SortType; label: string }[] = [
  { value: 'age', label: 'Newest' },
  { value: 'title', label: 'Alphabetically' },
  { value: 'price', label: 'Cheapest' },
];

export const PER_PAGE_OPTIONS = ['4', '8', '16', 'all'];
export const DEFAULT_PER_PAGE = '16';

export function sortProducts(products: Product[], sort: SortType) {
  const copy = [...products];

  switch (sort) {
    case 'title':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'price':
      return copy.sort((a, b) => a.price - b.price);
    default:
      return copy.sort((a, b) => b.year - a.year || b.fullPrice - a.fullPrice);
  }
}
