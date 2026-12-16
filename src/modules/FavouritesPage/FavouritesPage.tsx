import { Breadcrumbs, Container, ProductsList } from '@shared/components';

import { useAppSelector } from '@store/hooks';
import { selectFavoritesItems } from '@store/selectors/favoritesSelectors';

import s from './FavouritesPage.module.scss';

export const FavouritesPage = () => {
  const favorites = useAppSelector(selectFavoritesItems);

  const totalCount = favorites.length;
  const isEmpty = totalCount === 0;

  return (
    <Container>
      <div className={s.breadcrumbs}>
        <Breadcrumbs items={[{ label: 'Favourites' }]} />
      </div>

      <section className={s.content}>
        <h1 className={s.title}>Favourites</h1>

        <p className={s.count}>
          {totalCount} {totalCount === 1 ? 'item' : 'items'}
        </p>

        {isEmpty ? (
          <p className={s.emptyMessage}>You have no favourites yet</p>
        ) : (
          <ProductsList products={favorites} className={s.list} />
        )}
      </section>
    </Container>
  );
};
