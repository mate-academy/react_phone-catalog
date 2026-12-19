import { Product } from '../../types/Product';
import { ProductCard } from '../ProductCard';
import styles from './ProductsList.module.scss';

export const ProductsList = ({ products }: { products: Product[] }) => (
  <div className={styles.list}>
    {products.map(product => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);
