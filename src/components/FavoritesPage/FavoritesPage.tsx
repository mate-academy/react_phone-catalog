import { useFavorites } from '../../hooks/useFavourites';
import { Breadcrumbs } from '../Breadcrumbs';
import { ProductsList } from '../ProductsList';
import styles from './FavoritesPage.module.scss';

export const FavoritesPage = () => {
  const { favorites } = useFavorites();

  return (
    <div className={styles.page}>
      <Breadcrumbs title="Favorites" />
      <h1 className={styles.title}>Favorites</h1>

      <p className={styles.count}>
        {favorites.length} {favorites.length === 1 ? 'model' : 'models'}
      </p>

      {favorites.length === 0 ? (
        <p className={styles.empty}>You have no favorite products yet.</p>
      ) : (
        <div className={styles.products}>
          <ProductsList products={favorites} />
        </div>
      )}
    </div>
  );
};
