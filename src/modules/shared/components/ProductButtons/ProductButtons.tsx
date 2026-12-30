import classNames from 'classnames';
import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import { useCart } from '../../../../context/CartContext';
import { useFavorites } from '../../../../context/FavoritesContext';
import type { Product } from '../../../../types/types';
import styles from './ProductButtons.module.scss';

type Props = {
  product: Product;
  size?: 'compact' | 'small' | 'large';
};

export function ProductButtons({ product, size = 'small' }: Props) {
  const { isInCart, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const isAdded = isInCart(product.itemId);
  const isLiked = isFavorite(product.itemId);

  return (
    <div
      className={classNames(
        styles['product-buttons'],
        styles[`product-buttons--${size}`],
      )}
    >
      <button
        type="button"
        className={classNames(styles['product-buttons__cart'], {
          [styles['is-added']]: isAdded,
        })}
        onClick={() => addToCart(product)}
      >
        {isAdded ? 'Added to cart' : 'Add to cart'}
      </button>
      <button
        type="button"
        className={classNames(styles['product-buttons__favorite'], {
          [styles['is-active']]: isLiked,
        })}
        aria-label="Favorite"
        aria-pressed={isLiked}
        onClick={() => toggleFavorite(product)}
      >
        {isLiked ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
}
