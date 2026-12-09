import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFavorites } from '../shared/context/FavoritesContext';
import { filterByQuery } from '../shared/utils/productSelections';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { Message } from '../shared/components/Message';
import { ProductsList } from '../shared/components/ProductsList';
import styles from './FavoritesPage.module.scss';

export const FavoritesPage: React.FC = () => {
  const { favorites } = useFavorites();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  const visibleFavorites = useMemo(
    () => filterByQuery(favorites, query),
    [favorites, query],
  );

  const renderContent = () => {
    if (!favorites.length) {
      return <Message text="Your favourites list is empty" />;
    }

    if (!visibleFavorites.length) {
      return <Message text="There are no products matching the query" />;
    }

    return <ProductsList products={visibleFavorites} />;
  };

  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: 'Favourites' }]} />

      <div className={styles.heading}>
        <h1 className={styles.title}>Favourites</h1>
        <p className={styles.count}>
          {visibleFavorites.length}{' '}
          {visibleFavorites.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {renderContent()}
    </div>
  );
};
