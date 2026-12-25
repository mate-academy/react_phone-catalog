import { Category } from '@/api/products';
import { DropdownOption } from '@/modules/shared/components/Dropdown';

export type SortOption = 'age' | 'title' | 'price';
export type PerPageOption = '4' | '8' | '16' | 'all';

export const SORT_OPTIONS: DropdownOption<SortOption>[] = [
  { value: 'age', label: 'Newest' },
  { value: 'title', label: 'Alphabetically' },
  { value: 'price', label: 'Cheapest' },
];

export const PER_PAGE_OPTIONS: DropdownOption<PerPageOption>[] = [
  { value: '4', label: '4' },
  { value: '8', label: '8' },
  { value: '16', label: '16' },
  { value: 'all', label: 'all' },
];

export const CATEGORY_LABELS: Record<Category, string> = {
  phones: 'Phones',
  tablets: 'Tablets',
  accessories: 'Accessories',
};

export const VALID_SORTS = new Set<SortOption>(['age', 'title', 'price']);
export const VALID_PER_PAGE = new Set<PerPageOption>(['4', '8', '16', 'all']);
