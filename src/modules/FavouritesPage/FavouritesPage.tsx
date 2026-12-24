import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './FavouritesPage.module.scss';
import chevronUpIcon from '@/icons/Arrow_Up.svg';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { useStore } from '../shared/context/StoreContext';
import { ProductsList } from '../shared/components/ProductsList';

export const FavouritesPage = () => {
  const navigate = useNavigate();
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

  const count = favouriteProducts.length;

  return (
    <section className={styles.favourites}>
      <Breadcrumbs
        items={[{ label: 'Favourites' }]}
        className={styles.favourites__breadcrumbs}
      />

      <button
        type="button"
        className={styles.favourites__back}
        onClick={() => navigate('/')}
      >
        <img
          src={chevronUpIcon}
          alt=""
          aria-hidden="true"
          className={styles.favourites__backIcon}
        />
        <span className="text-small">Back</span>
      </button>

      <h1 className={styles.favourites__title}>Favourites</h1>
      {count > 0 && (
        <p className={`text-small ${styles.favourites__count}`}>
          {count} {count === 1 ? 'item' : 'items'}
        </p>
      )}

      {count > 0 ? (
        <ProductsList products={favouriteProducts} />
      ) : (
        <p className={styles.favourites__empty}>
          You have no favourite products yet
        </p>
      )}
    </section>
  );
};
