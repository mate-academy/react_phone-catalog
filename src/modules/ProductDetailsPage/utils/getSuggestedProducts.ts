import type { Product } from '@shared/types';
import { shuffle } from '@shared/utils';

export const getSuggestedProducts = (
  products: readonly Product[],
  currentProductId: string,
  category: Product['category'],
): Product[] => {
  const filteredProducts = products.filter(
    product =>
      product.itemId !== currentProductId && product.category === category,
  );

  return shuffle(filteredProducts);
};
