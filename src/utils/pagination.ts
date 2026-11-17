export const PER_PAGE = ['4', '8', '16', 'all'] as const;

export type PerPageType = (typeof PER_PAGE)[number];

export const DEFAULT_PER_PAGE: PerPageType = 'all';

export const isPerPageType = (value: string | null): value is PerPageType => {
  return value !== null && (PER_PAGE as readonly string[]).includes(value);
};

export const PER_PAGE_OPTIONS: { value: PerPageType; label: string }[] = [
  { value: '4', label: '4' },
  { value: '8', label: '8' },
  { value: '16', label: '16' },
  { value: 'all', label: 'All' },
];

const VISIBLE_PAGES = 4;

export const getVisiblePages = (
  currentPage: number,
  pagesCount: number,
): number[] => {
  const count = Math.min(VISIBLE_PAGES, pagesCount);

  let start = currentPage - Math.floor(count / 2);

  start = Math.max(1, start);
  start = Math.min(start, pagesCount - count + 1);

  return Array.from({ length: count }, (_, index) => start + index);
};
