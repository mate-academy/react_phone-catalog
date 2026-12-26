import styles from './Favorites.module.scss';
import { useProducts } from '../../../shared/hooks/useProducts';
import { useFavorites } from '../../../shared/context/FavoritesProvider';
import { useMemo } from 'react';
import { Loader } from '../../../shared/components/Loader';
import { ErrorMessage } from '../../../shared/components/ErrorMessage';
import { ProductList } from '../../../shared/components/ProductList';
import { Breadcrumbs } from '../../../shared/components/Breadcrumbs';

export const Favorites = () => {
  const { products: allProducts, isLoading, hasError, reload } = useProducts();
  const { favorites } = useFavorites();
  const products = useMemo(() => {
    return allProducts.filter(product => favorites.includes(product.itemId));
  }, [allProducts, favorites]);

  return (
    <div className={styles.favorites}>
      <h1 className={styles.favorites__pageName}>Favorites</h1>
      <div className={styles.favorites__location}>
        <Breadcrumbs category="favorites" />
      </div>

      {isLoading && (
        <div className={styles.favorites__notify}>
          <Loader />
        </div>
      )}
      {hasError && <ErrorMessage onReload={reload} />}
      {!isLoading && !hasError && products.length === 0 && (
        <h2 className={styles.favorites__notify}>There are no Favorites yet</h2>
      )}

      {!isLoading && !hasError && products.length !== 0 && (
        <>
          <div className={styles.favorites__content}>
            <h2 className={styles.favorites__title}>Favorites</h2>
            <p className={styles.favorites__itemsCount}>
              {products.length} models
            </p>

            <ProductList products={products} />
          </div>
        </>
      )}
    </div>
  );
};
