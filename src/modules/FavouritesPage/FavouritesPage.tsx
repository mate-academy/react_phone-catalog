import { useMemo } from 'react';
import styles from './FavouritesPage.module.scss';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { useStore } from '../shared/context/StoreContext';
import { ProductsList } from '../shared/components/ProductsList';

export const FavouritesPage = () => {
  const { products, favouriteIds } = useStore();

  const favouriteProducts = useMemo(
    () =>
      products.filter(
        product =>
          favouriteIds.has(String(product.itemId ?? product.id)) ||
          favouriteIds.has(String(product.id)),
      ),
    [products, favouriteIds],
  );

  return (
    <section className={styles.favourites}>
      <Breadcrumbs
        items={[{ label: 'Favourites' }]}
        className={styles.favourites__breadcrumbs}
      />

      <h1 className={styles.favourites__title}>Favourites</h1>
      <p className={`text-small ${styles.favourites__count}`}>
        {favouriteProducts.length} items
      </p>

      {favouriteProducts.length > 0 ? (
        <ProductsList products={favouriteProducts} />
      ) : (
        <p>You have no favourite products yet</p>
      )}
    </section>
  );
};
