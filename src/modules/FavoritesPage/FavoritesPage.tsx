import { useFavorites } from '../../hooks/useFavorites';

import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ProductsList } from '../../components/ProductsList';

import styles from './FavoritesPage.module.scss';

export const FavoritesPage = () => {
  const { favoriteProducts, totalFavorites, error } = useFavorites();

  const isFavoritesEmpty = totalFavorites === 0;

  return (
    <section className={styles.favoritesPage}>
      <div className={styles.container}>
        <Breadcrumbs items={[{ label: 'Favourites' }]} />

        <h1 className={styles.title}>Favourites</h1>

        <p className={styles.itemsCount}>
          {totalFavorites} {totalFavorites === 1 ? 'item' : 'items'}
        </p>

        {error && (
          <p className={styles.errorMessage} role="alert">
            {error}
          </p>
        )}

        <div className={styles.products}>
          {isFavoritesEmpty ? (
            <p className={styles.emptyMessage}>Your favourites list is empty</p>
          ) : (
            <ProductsList products={favoriteProducts} />
          )}
        </div>
      </div>
    </section>
  );
};
