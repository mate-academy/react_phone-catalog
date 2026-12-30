import { Product } from '../../types/Product';
import styles from './ProductCard.module.scss';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavourites';
import { useCart } from '../../hooks/useCart';

type Props = {
  product: Product;
  showFullPrice?: boolean;
};

export const ProductCard = ({ product, showFullPrice = true }: Props) => {
  const { favorites, toggleFavorite } = useFavorites();

  const { cart, dispatch } = useCart();

  const isInCart = cart.some(item => item.product.itemId === product.itemId);

  const isFavorite = favorites.some(item => item.itemId === product.itemId);

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.itemId}`} className={styles.imageLink}>
        <img
          className={styles.image}
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.name}
        />
      </Link>
      <h2 className={styles.name}>
        <Link to={`/product/${product.itemId}`}>{product.name}</Link>
      </h2>
      <div className={styles.prices}>
        <span className={styles.price}>${product.price}</span>
        {showFullPrice && (
          <del className={styles.fullPrice}>${product.fullPrice}</del>
        )}
      </div>
      <dl className={styles.specs}>
        <div>
          <dt>Screen</dt>
          <dd>{product.screen}</dd>
        </div>

        <div>
          <dt>Capacity</dt>
          <dd>{product.capacity}</dd>
        </div>

        <div>
          <dt>RAM</dt>
          <dd>{product.ram}</dd>
        </div>
      </dl>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.addToCart}
          onClick={() => dispatch({ type: 'add', product })}
          disabled={isInCart}
        >
          {isInCart ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          type="button"
          className={styles.favorite}
          onClick={() => toggleFavorite(product)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${product.name} from favorites`
              : `Add ${product.name} to favorites`
          }
        >
          <img
            src={`${import.meta.env.BASE_URL}img/icons/${
              isFavorite ? 'favorites-filled.svg' : 'favorites.svg'
            }`}
            alt=""
            width={16}
            height={16}
          />
        </button>
      </div>
    </article>
  );
};
