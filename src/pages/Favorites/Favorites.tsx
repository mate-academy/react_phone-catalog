import { useShop } from '../../context/ShopContext';

import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';
import { ProductsList } from '../../components/ProductsList/ProductsList';

export const Favorites = () => {
  const { favorites } = useShop();

  return (
    <main className="container page favorites-page">
      <Breadcrumb items={[{ label: 'Favorites' }]} />

      <h1>Favorites</h1>

      <p className="muted">{favorites.length} items</p>

      {favorites.length ? (
        <ProductsList products={favorites} />
      ) : (
        <p>No favorite products yet</p>
      )}
    </main>
  );
};
