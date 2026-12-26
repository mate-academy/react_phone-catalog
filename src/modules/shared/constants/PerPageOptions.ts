export const perPageOptions = ['4', '8', '16', 'all'] as const;

export type PerPage = (typeof perPageOptions)[number];
