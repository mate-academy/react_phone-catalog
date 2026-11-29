import type { Product } from '../../types/product';

import { Link } from 'react-router-dom';
import styles from './ProductCard.module.scss';

import { useCart } from '../../hooks/useCart';
import { useFavorites } from '../../hooks/useFavorites';

import { BASE_URL } from '../../constants/config';

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const productUrl = `/product/${product.itemId}`;

  const { cartItems, addToCart } = useCart();
  const { favoriteProducts, toggleFavorite } = useFavorites();

  const isInCart = cartItems.some(item => item.id === product.itemId);
  const isFavorite = favoriteProducts.some(
    item => item.itemId === product.itemId,
  );

  return (
    <article className={styles.card}>
      <Link to={productUrl} className={styles.imageLink}>
        <img
          src={`${BASE_URL}${product.image}`}
          alt={product.name}
          className={styles.image}
        />
      </Link>

      <h3 className={styles.name}>
        <Link to={productUrl} className={styles.nameLink}>
          {product.name}
        </Link>
      </h3>

      <div className={styles.prices}>
        <span className={styles.price}>${product.price}</span>

        {product.fullPrice !== product.price && (
          <span className={styles.fullPrice}>${product.fullPrice}</span>
        )}
      </div>

      <div className={styles.divider}></div>

      <div className={styles.specs}>
        <div className={styles.spec}>
          <span className={styles.specLabel}>Screen</span>
          <span className={styles.specValue}>{product.screen}</span>
        </div>

        <div className={styles.spec}>
          <span className={styles.specLabel}>Capacity</span>
          <span className={styles.specValue}>{product.capacity}</span>
        </div>

        <div className={styles.spec}>
          <span className={styles.specLabel}>RAM</span>
          <span className={styles.specValue}>{product.ram}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.addToCartButton}
          onClick={() => addToCart(product)}
          disabled={isInCart}
        >
          {isInCart ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          type="button"
          className={styles.favoriteButton}
          aria-label="Add to favourites"
          onClick={() => toggleFavorite(product)}
          aria-pressed={isFavorite}
        >
          <img
            src={
              isFavorite
                ? `${BASE_URL}img/icons/favourites-filled.svg`
                : `${BASE_URL}img/icons/favourites.svg`
            }
            alt=""
          />
        </button>
      </div>
    </article>
  );
};
