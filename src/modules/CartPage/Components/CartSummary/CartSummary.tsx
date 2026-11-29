import { useCart } from '../../../../hooks/useCart';

import styles from './CartSummary.module.scss';

export const CartSummary = () => {
  const { totalPrice, totalQuantity, clearCart } = useCart();

  const handleCheckout = () => {
    const isConfirmed = window.confirm(
      'Checkout is not implemented yet. Do you want to clear the cart?',
    );

    if (isConfirmed) {
      clearCart();
    }
  };

  return (
    <div className={styles.summary}>
      <p className={styles.totalPrice}>${totalPrice}</p>

      <p className={styles.totalQuantity}>
        Total for {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
      </p>

      <div className={styles.divider} />

      <button
        type="button"
        className={styles.checkoutButton}
        onClick={handleCheckout}
      >
        Checkout
      </button>
    </div>
  );
};
