import { Link } from 'react-router-dom';
import { Product, useShop } from '../../context/ShopContext';
import { HeartIcon } from '../Header/Header';

export const ProductCard = ({ product }: { product: Product }) => {
  const { cart, favorites, addCart, toggleFavorite } = useShop();

  const added = cart.some(item => item.product.id === product.id);
  const favorite = favorites.some(item => item.id === product.id);
  const image = `/${product.image || 'img/product-not-found.png'}`;
  const id = product.itemId || product.id;

  const price = Number(product.price);
  const fullPrice = Number(product.fullPrice);

  return (
    <article className="product-card">
      <Link to={`/product/${id}`} className="product-image">
        <img src={image} alt={product.name} />
      </Link>

      <Link to={`/product/${id}`} className="product-title">
        {product.name}
      </Link>

      <div className="price">
        {Number.isFinite(price) ? <b>${price}</b> : <b>Price unavailable</b>}

        {Number.isFinite(fullPrice) && fullPrice > 0 && fullPrice !== price && (
          <del>${fullPrice}</del>
        )}
      </div>

      <hr />

      <div className="spec">
        <span>Screen</span>
        <b>{product.screen || '—'}</b>
      </div>

      <div className="spec">
        <span>Capacity</span>
        <b>{product.capacity || '—'}</b>
      </div>

      <div className="spec">
        <span>RAM</span>
        <b>{product.ram || '—'}</b>
      </div>

      <div className="card-actions">
        <button
          className={added ? 'added' : ''}
          onClick={() => !added && addCart(product)}
        >
          {added ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          className={`heart ${favorite ? 'selected' : ''}`}
          onClick={() => toggleFavorite(product)}
          aria-label="Toggle favorite"
          aria-pressed={favorite}
        >
          <HeartIcon filled={favorite} />
        </button>
      </div>
    </article>
  );
};
