import type { CartItem as CartItemType } from '@store/slices/cartSlice';

import { CartItem } from '../CartItem';

import s from './CartList.module.scss';

interface CartListProps {
  items: CartItemType[];
}

export const CartList = ({ items }: CartListProps) => {
  return (
    <ul className={s.cartList}>
      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
    </ul>
  );
};
