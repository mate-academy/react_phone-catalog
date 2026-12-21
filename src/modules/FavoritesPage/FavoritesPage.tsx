import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { Loader } from '../../components/Loader';
import { ProductsList } from '../../components/ProductsList';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useCatalog } from '../../hooks/useCatalog';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import styles from './FavoritesPage.module.scss';

export const FavoritesPage = () => {
  const { favorites } = useFavorites();
  const { products, loading } = useCatalog();

  useDocumentTitle('Favorites');

  const favoriteProducts = useMemo(
    () => products.filter(product => favorites.includes(product.itemId)),
    [products, favorites],
  );

  return (
    <div className={`container page ${styles.page}`}>
      <h1 className="page-title">Favorites</h1>
      <p className="page-subtitle" aria-live="polite">
        {favorites.length} {favorites.length === 1 ? 'item' : 'items'}
      </p>

      {loading && favorites.length > 0 && <Loader count={favorites.length} />}

      {!loading && favoriteProducts.length === 0 && (
        <div className="empty-state">
          <Icon name="heart" size={56} />
          <h2>No favorites yet</h2>
          <p>Tap the heart on any product to save it here.</p>
          <Link to="/phones" className="btn btn-primary">
            Browse products
          </Link>
        </div>
      )}

      {!loading && favoriteProducts.length > 0 && (
        <ProductsList products={favoriteProducts} />
      )}
    </div>
  );
};
