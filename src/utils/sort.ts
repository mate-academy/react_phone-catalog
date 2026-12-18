export const SORT_TYPES = ['age', 'title', 'price'] as const;
export type SortType = (typeof SORT_TYPES)[number];

export const DEFAULT_SORT: SortType = 'age';

export const isSortType = (value: string | null): value is SortType => {
  return value !== null && (SORT_TYPES as readonly string[]).includes(value);
};

export const SORT_OPTIONS: { value: SortType; label: string }[] = [
  { value: 'age', label: 'Newest' },
  { value: 'title', label: 'Alphabetically' },
  { value: 'price', label: 'Cheapest' },
];
