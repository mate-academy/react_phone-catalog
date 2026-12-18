import React from 'react';
import { Product } from '../../types/Product';
import { Breadcrumbs } from '../Breadcrumbs';
import { ProductsList } from '../ProductsList';
import styles from './FavoritesPage.module.scss';
import { useFavorites } from '../../context/FavoritesContext';

type Props = {
  products: Product[];
};

export const FavoritesPage: React.FC<Props> = ({ products }) => {
  const { favorites } = useFavorites();

  const favoriteProducts: Product[] = products.filter(product =>
    favorites.includes(product.itemId),
  );

  return (
    <section className={styles.page}>
      <Breadcrumbs page="Favourites" />

      <h1 className={`title-h1 ${styles.title}`}>Favourites</h1>
      <p className={styles.count}>{favoriteProducts.length} items</p>

      {favoriteProducts.length > 0 ? (
        <div className={styles.list}>
          <ProductsList products={favoriteProducts} />
        </div>
      ) : (
        <p className={styles.empty}>There are no favourites yet</p>
      )}
    </section>
  );
};
