import React from 'react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard';
import styles from './ProductsList.module.scss';

type Props = {
  products: Product[];
};

export const ProductsList: React.FC<Props> = ({ products }) => (
  <ul className={styles.list}>
    {products.map(product => (
      <li key={product.itemId}>
        <ProductCard product={product} />
      </li>
    ))}
  </ul>
);
