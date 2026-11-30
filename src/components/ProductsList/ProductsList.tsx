import React from 'react';
import { ProductCard } from '../ProductCard';
import type { Product } from '../../types/Product';
import styles from './ProductsList.module.scss';

type Props = {
  products: Product[];
  className?: string;
  compactImages?: boolean;
};

export const ProductsList: React.FC<Props> = ({
  products,
  className = '',
  compactImages = false,
}) => {
  return (
    <div className={`${styles.root} ${className}`.trim()}>
      {products.map(product => (
        <ProductCard
          key={product.itemId}
          itemId={product.itemId}
          image={product.image}
          name={product.name}
          price={product.price}
          fullPrice={product.fullPrice}
          screen={product.screen}
          capacity={product.capacity}
          ram={product.ram}
          compactImage={compactImages}
        />
      ))}
    </div>
  );
};
