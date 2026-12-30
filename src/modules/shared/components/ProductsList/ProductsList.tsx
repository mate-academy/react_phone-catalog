import type { Product } from '../../../../types/types';
import { ProductCard } from '../ProductCard';
import styles from './ProductsList.module.scss';

type Props = {
  products: Product[];
};

export function ProductsList({ products }: Props) {
  return (
    <div className={styles['products-list']}>
      {products.map(product => (
        <ProductCard product={product} key={product.itemId} />
      ))}
    </div>
  );
}
