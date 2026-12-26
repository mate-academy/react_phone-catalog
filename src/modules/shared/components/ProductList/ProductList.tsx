import styles from './ProductList.module.scss';
import { Product } from '../../types/Product';
import { ProductCard } from '../ProductCard';

export const ProductList = ({ products }: { products: Product[] }) => {
  return (
    <div className={styles.productList}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          showDiscount={product.fullPrice !== product.price}
        />
      ))}
    </div>
  );
};
