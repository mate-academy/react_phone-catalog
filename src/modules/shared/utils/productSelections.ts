import { Product } from '../types';

export function getHotPriceProducts(products: Product[], limit = 20) {
  return products
    .filter(product => product.fullPrice > product.price)
    .sort((a, b) => b.fullPrice - b.price - (a.fullPrice - a.price))
    .slice(0, limit);
}

export function getBrandNewProducts(products: Product[], limit = 20) {
  return [...products]
    .sort((a, b) => b.year - a.year || a.price - b.price)
    .slice(0, limit);
}

export function filterByQuery(products: Product[], query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return products;
  }

  const words = normalizedQuery.split(/\s+/);

  return products.filter(product => {
    const name = product.name.toLowerCase();

    return words.every(word => name.includes(word));
  });
}
