import { Product } from '../types/Product';

export const getSuggestedProducts = (
  products: Product[],
  currentProductId: string,
): Product[] => {
  const suggestions = products.filter(
    product => product.itemId !== currentProductId,
  );

  for (let index = suggestions.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [suggestions[index], suggestions[randomIndex]] = [
      suggestions[randomIndex],
      suggestions[index],
    ];
  }

  return suggestions.slice(0, 4);
};
