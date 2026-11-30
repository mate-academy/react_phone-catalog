import { get } from './client';
import type { Category } from '../types/Product';
import type { ProductDetails } from '../types/ProductDetails';

export const getCategoryProductDetails = (category: Category) => {
  return get<ProductDetails[]>(`/${category}.json`);
};
