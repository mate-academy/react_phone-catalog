import { useFavorites } from '../shared/context/FavoritesContext';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Product } from '../../types';
import { ProductCard } from '../shared/components/ProductCard';
import { getProducts } from '../../services/products';
import styles from './FavoritesPage.module.scss';

export const FavoritesPage: React.FC = () => {
  const { favoriteItems } = useFavorites();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const favoriteProducts = products.filter(product =>
    favoriteItems.some(item => item.itemId === product.itemId),
  );

  return (
    <div className={styles.favoritesPage}>
      <button
        type="button"
        className={styles.backButton}
        onClick={() => {
          navigate('/');
        }}
      >
        <img src="./img/icons/Home.svg" alt="home" />
        <img
          className={styles.iconArrow}
          src="./img/icons/Arrow.svg"
          alt="back"
        />
        <span>Favourites</span>
      </button>

      <h1 className={styles.favoritesPage_title}>Favourites</h1>

      {favoriteItems.length >= 1 && (
        <p className={styles.favoritesPage_totalItems}>
          {favoriteItems.length} {favoriteItems.length === 1 ? 'item' : 'items'}
        </p>
      )}

      {favoriteItems.length > 0 ? (
        <div className={styles.favoritesPage_list}>
          {favoriteProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className={styles.favoritesPage_empty}>Favorites are empty</p>
      )}
    </div>
  );
};
