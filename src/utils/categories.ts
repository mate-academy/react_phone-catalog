export const CATEGORIES = ['phones', 'tablets', 'accessories'] as const;

export type Category = (typeof CATEGORIES)[number];

export const isCategory = (value: string | undefined): value is Category => {
  return (CATEGORIES as readonly string[]).includes(value as string);
};

export const CATEGORY_TITLES: Record<Category, string> = {
  phones: 'Mobile phones',
  tablets: 'Tablets',
  accessories: 'Accessories',
};
