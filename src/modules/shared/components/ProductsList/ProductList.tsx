import { Product } from '@/types/Product';
import styles from './ProductList.module.scss';
import { ProductCard } from '../ProductCard';
import { useStore } from '../../context/StoreContext';

interface ProductsListProps {
  products: Product[];
}

const getKey = (product: Product) => String(product.itemId ?? product.id);

export const ProductsList = ({ products }: ProductsListProps) => {
  const { cartIds, favouriteIds, onAddToCart, onToggleFavourite } = useStore();

  return (
    <div className={styles['products-list']}>
      {products.map(product => {
        const key = getKey(product);

        return (
          <div key={key} className={styles['product-list__item']}>
            <ProductCard
              product={product}
              isAdded={cartIds.has(key) || cartIds.has(String(product.id))}
              isFavourite={
                favouriteIds.has(key) || favouriteIds.has(String(product.id))
              }
              onAddToCart={onAddToCart}
              onToggleFavourite={onToggleFavourite}
            />
          </div>
        );
      })}
    </div>
  );
};
