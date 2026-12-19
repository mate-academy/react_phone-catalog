import { Container } from '../../components/Container';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { PageTitle } from '../../components/PageTitle';
import { ProductsList } from '../../components/ProductsList';
import { StatusMessage } from '../../components/StatusMessage';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './FavoritesPage.module.scss';

export const FavoritesPage = () => {
  const { favorites } = useFavorites();

  return (
    <Container>
      <Breadcrumbs items={[{ label: 'Favourites' }]} />
      <PageTitle
        title="Favourites"
        subtitle={`${favorites.length} ${favorites.length === 1 ? 'item' : 'items'}`}
      />

      {favorites.length === 0 ? (
        <StatusMessage title="There are no favourites yet" />
      ) : (
        <div className={styles.list}>
          <ProductsList products={favorites} />
        </div>
      )}
    </Container>
  );
};
