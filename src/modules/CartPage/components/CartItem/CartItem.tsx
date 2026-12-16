import { Link } from 'react-router-dom';

import { useAppDispatch } from '@store/hooks';
import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from '@store/slices/cartSlice';

import type { CartItem as CartItemType } from '@store/slices/cartSlice';

import { QuantityControl } from '../QuantityControl';

import s from './CartItem.module.scss';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
  const dispatch = useAppDispatch();

  const { id, itemId, category, name, image, price, quantity } = item;

  const totalPrice = price * quantity;
  const productUrl = `/${category}/${itemId}`;

  const handleIncrement = () => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = () => {
    dispatch(decrementQuantity(id));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(id));
  };

  return (
    <li className={s.cartItem}>
      <button
        className={s.removeButton}
        type="button"
        onClick={handleRemove}
        aria-label={`Remove ${name} from cart`}
      >
        <svg className={s.removeIcon} aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-close`} />
        </svg>
      </button>

      <Link to={productUrl} state={{ fromApp: true }} className={s.imageLink}>
        <img className={s.image} src={image} alt={name} loading="lazy" />
      </Link>

      <Link to={productUrl} state={{ fromApp: true }} className={s.name}>
        {name}
      </Link>

      <div className={s.quantity}>
        <QuantityControl
          quantity={quantity}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
      </div>

      <p className={s.price}>${totalPrice}</p>
    </li>
  );
};
