import React from 'react';
import classNames from 'classnames';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { Icon } from '../Icon';
import styles from './ProductActions.module.scss';

type Props = {
  product: Product;
  size?: 'small' | 'large';
};

export const ProductActions: React.FC<Props> = ({
  product,
  size = 'small',
}) => {
  const { addToCart, isInCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const inCart = isInCart(product.itemId);
  const favorite = isFavorite(product.itemId);

  return (
    <div
      className={classNames(styles.actions, {
        [styles.large]: size === 'large',
      })}
    >
      <button
        type="button"
        className={classNames(styles.cartButton, {
          [styles.added]: inCart,
        })}
        onClick={() => addToCart(product)}
        disabled={inCart}
      >
        {inCart ? 'Added to cart' : 'Add to cart'}
      </button>

      <button
        type="button"
        className={classNames(styles.favoriteButton, {
          [styles.favoriteActive]: favorite,
        })}
        onClick={() => toggleFavorite(product)}
        aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={favorite}
      >
        <Icon name={favorite ? 'heartFilled' : 'heart'} />
      </button>
    </div>
  );
};
