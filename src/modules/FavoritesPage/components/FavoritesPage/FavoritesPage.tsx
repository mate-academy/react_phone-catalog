import { useContext } from 'react';
import { Breadcrumbs } from '../../../shared/components/Breadcrumbs';
import { ProductList } from '../../../shared/components/ProductList';
import styles from './FavoritesPage.module.scss';
import { FavoritesContext } from '../../../../contexts/FavoritesContext';

export const FavoritesPage = () => {
  const { favoritesGoods } = useContext(FavoritesContext);

  return (
    <div className={styles.container}>
      <Breadcrumbs />

      <h1 className={styles.title}>Favorites</h1>

      {!!favoritesGoods.length ? (
        <>
          <p
            className={styles.items_quantity}
          >{`${favoritesGoods.length} items`}</p>

          <div className={styles.cards}>
            <ProductList goods={favoritesGoods} catalog />
          </div>
        </>
      ) : (
        <div className={styles.empty_favorites_message}>
          Your favorites are empty
        </div>
      )}
    </div>
  );
};
