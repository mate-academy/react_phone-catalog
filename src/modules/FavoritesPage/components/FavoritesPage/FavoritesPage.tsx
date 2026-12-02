import { useContext } from 'react';
import { Breadcrumbs } from '../../../shared/components/Breadcrumbs';
import { ProductList } from '../../../shared/components/ProductList';
import styles from './FavoritesPage.module.scss';
import { FavouritesContext } from '../../../../contexts/FavouritesContext';

export const FavoritesPage = () => {
  const { favouritesGoods } = useContext(FavouritesContext);

  return (
    <div className={styles.container}>
      <Breadcrumbs />

      <h1 className={styles.title}>Favourites</h1>

      {!!favouritesGoods.length ? (
        <>
          <p
            className={styles.items_quantity}
          >{`${favouritesGoods.length} items`}</p>

          <div className={styles.cards}>
            <ProductList goods={favouritesGoods} catalog />
          </div>
        </>
      ) : (
        <div className={styles.empty_favourites_message}>
          Your favourites are empty
        </div>
      )}
    </div>
  );
};
