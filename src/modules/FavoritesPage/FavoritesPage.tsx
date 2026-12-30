import { useFavorites } from '../../context/FavoritesContext';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { ProductsList } from '../shared/components/ProductsList';
import styles from './FavoritesPage.module.scss';

export function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <main className={styles.favorites}>
      <div className="container">
        <Breadcrumbs />
        <h1 className={styles.favorites__title}>Favorites</h1>

        {favorites.length === 0 ? (
          <p className={styles.favorites__empty}>There are no favorites yet</p>
        ) : (
          <>
            <p className={styles.favorites__count}>
              {favorites.length} {favorites.length === 1 ? 'item' : 'items'}
            </p>
            <ProductsList products={favorites} />
          </>
        )}
      </div>
    </main>
  );
}
