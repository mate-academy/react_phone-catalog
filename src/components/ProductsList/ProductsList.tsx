import type { Product } from '../../types/product';
import { ProductCard } from '../ProductCard';

import styles from './ProductsList.module.scss';

interface Props {
  products: Product[];
}

export const ProductsList = ({ products }: Props) => {
  return (
    <div className={styles.list}>
      {products.map(product => (
        <ProductCard key={product.itemId} product={product} />
      ))}
    </div>
  );
};
