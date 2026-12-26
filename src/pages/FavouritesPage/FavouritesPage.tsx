import { Link } from 'react-router-dom';

import { ProductCard } from '../../components/ProductCard/ProductCard';
import { useFavourites } from '../../context/FavouritesContext';
import { useProducts } from '../../context/ProductsContext';

import './FavouritesPage.scss';

export const FavouritesPage = () => {
  const { favourites } = useFavourites();
  const { products, loading, error } = useProducts();

  const favouriteProducts = products.filter(product =>
    favourites.includes(product.id),
  );

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="home favourites-page">
      <div className="favourites-page__breadcrumbs">
        <Link to="/">Home</Link>
        <span>›</span>
        <span>Favourites</span>
      </div>

      <h1 className="favourites-page__title">Favourites</h1>

      <p className="favourites-page__count">{favouriteProducts.length} items</p>

      {favouriteProducts.length === 0 ? (
        <div className="favourites-page__empty">
          <h2>Your favourites list is empty</h2>

          <Link to="/">Continue shopping</Link>
        </div>
      ) : (
        <div className="cartphones">
          {favouriteProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
