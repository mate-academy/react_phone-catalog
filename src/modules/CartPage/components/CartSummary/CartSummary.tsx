import { useAppDispatch, useAppSelector } from '@store/hooks';

import {
  selectCartTotalItems,
  selectCartTotalPrice,
} from '@store/selectors/cartSelectors';

import { clearCart } from '@store/slices/cartSlice';

import s from './CartSummary.module.scss';

export const CartSummary = () => {
  const dispatch = useAppDispatch();

  const totalItems = useAppSelector(selectCartTotalItems);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  const handleCheckout = () => {
    const isConfirmed = window.confirm(
      'Checkout is not implemented yet. Do you want to clear the Cart?',
    );

    if (isConfirmed) {
      dispatch(clearCart());
    }
  };

  return (
    <section className={s.summary} aria-label="Cart summary">
      <p className={s.price}>${totalPrice}</p>

      <p className={s.description}>
        Total for {totalItems} {totalItems === 1 ? 'item' : 'items'}
      </p>

      <hr className={s.divider} />

      <button
        className={s.checkoutButton}
        type="button"
        onClick={handleCheckout}
      >
        Checkout
      </button>
    </section>
  );
};
