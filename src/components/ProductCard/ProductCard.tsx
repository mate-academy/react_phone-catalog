import { Link } from 'react-router-dom';

import type { Product } from '../../data/products';

import { useFavourites } from '../../context/FavouritesContext';
import { useCart } from '../../context/CartContext';

import heartIcon from '../Header/imgHeader/serdce.svg';

type Props = {
  product: Product;
};

export const ProductCard = ({ product }: Props) => {
  const { favourites, toggleFavourite } = useFavourites();
  const { products, addToCart } = useCart();

  const isFavourite = favourites.includes(product.id);

  const isInCart = products.some(item => item.id === product.id);

  return (
    <article className="cartphone">
      <Link to={`/phones/${product.id}`}>
        <img
          className="cartphone__img"
          src={product.image}
          alt={product.name}
        />
      </Link>

      <Link className="cartphone__title" to={`/phones/${product.id}`}>
        {product.name}
      </Link>

      <div className="cartphone__prices">
        <p className="cartphone__price">${product.price}</p>

        {product.oldPrice && (
          <p className="cartphone__old-price">${product.oldPrice}</p>
        )}
      </div>

      <ul className="cartphone__specs">
        <li>
          <span>Screen</span>
          <span>{product.screen}</span>
        </li>

        <li>
          <span>Capacity</span>
          <span>{product.capacity}</span>
        </li>

        <li>
          <span>RAM</span>
          <span>{product.ram}</span>
        </li>
      </ul>

      <div className="cartphone__actions">
        <button
          className={
            isInCart
              ? 'cartphone__button cartphone__button--active'
              : 'cartphone__button'
          }
          type="button"
          disabled={isInCart}
          onClick={() => addToCart(product)}
        >
          {isInCart ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          className={
            isFavourite
              ? 'cartphone__favorite cartphone__favorite--active'
              : 'cartphone__favorite'
          }
          type="button"
          aria-label={
            isFavourite ? 'Remove from favourites' : 'Add to favourites'
          }
          aria-pressed={isFavourite}
          onClick={() => toggleFavourite(product.id)}
        >
          {isFavourite ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="#eb5757"
              aria-hidden="true"
            >
              <path d="M12 21 3.5 12.5C-3 6 6 0 12 7c6-7 15-1 8.5 5.5Z" />
            </svg>
          ) : (
            <img src={heartIcon} alt="" />
          )}
        </button>
      </div>
    </article>
  );
};
