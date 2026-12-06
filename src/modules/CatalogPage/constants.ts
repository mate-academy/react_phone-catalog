import { SortType } from '../shared/types';

export const SORT_OPTIONS = [
  { value: SortType.Newest, label: 'Newest' },
  { value: SortType.Alphabetically, label: 'Alphabetically' },
  { value: SortType.Cheapest, label: 'Cheapest' },
];

export const PER_PAGE_OPTIONS = [
  { value: '4', label: '4' },
  { value: '8', label: '8' },
  { value: '16', label: '16' },
  { value: 'all', label: 'All' },
];

export const DEFAULT_SORT = SortType.Newest;
export const DEFAULT_PER_PAGE = 'all';
