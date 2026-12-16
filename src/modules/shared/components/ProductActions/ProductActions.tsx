import type { Product } from '@shared/types';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { selectCartItems } from '@store/selectors/cartSelectors';
import { selectFavoritesItems } from '@store/selectors/favoritesSelectors';
import { addToCart } from '@store/slices/cartSlice';
import { toggleFavorite } from '@store/slices/favoritesSlice';
import cn from 'classnames';

import s from './ProductActions.module.scss';

interface ProductActionsProps {
  product: Product;
  variant?: 'card' | 'details';
}

export const ProductActions = ({
  product,
  variant = 'card',
}: ProductActionsProps) => {
  const dispatch = useAppDispatch();

  const isInCart = useAppSelector(state =>
    selectCartItems(state).some(item => item.id === product.id),
  );

  const isFavorite = useAppSelector(state =>
    selectFavoritesItems(state).some(item => item.id === product.id),
  );

  const heartIcon = isFavorite ? 'icon-heart-filled' : 'icon-heart';

  const handleAddToCart = () => {
    if (!isInCart) {
      dispatch(addToCart(product));
    }
  };

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(product));
  };

  return (
    <div
      className={cn(s.actions, {
        [s.details]: variant === 'details',
      })}
    >
      <button
        type="button"
        className={s.addToCart}
        onClick={handleAddToCart}
        disabled={isInCart}
      >
        {isInCart ? 'Added to cart' : 'Add to cart'}
      </button>

      <button
        type="button"
        className={cn(s.iconHeart, {
          [s.isFavorite]: isFavorite,
        })}
        onClick={handleToggleFavorite}
        aria-label="Favorite"
        aria-pressed={isFavorite}
      >
        <svg className={s.heartIcon} aria-hidden="true">
          <use
            href={`${import.meta.env.BASE_URL}img/sprite.svg#${heartIcon}`}
          />
        </svg>
      </button>
    </div>
  );
};
