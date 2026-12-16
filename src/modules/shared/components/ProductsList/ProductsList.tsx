import cn from 'classnames';

import { ProductCard } from '@shared/components/ProductCard';
import type { Product } from '@shared/types';

import s from './ProductsList.module.scss';

interface ProductsListProps {
  products: readonly Product[];
  className?: string;
}

export const ProductsList = ({ products, className }: ProductsListProps) => {
  return (
    <div className={cn(s.productsList, className)}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          showDiscount={product.fullPrice > product.price}
        />
      ))}
    </div>
  );
};
