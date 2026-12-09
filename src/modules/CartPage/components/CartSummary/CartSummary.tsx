import React from 'react';
import styles from './CartSummary.module.scss';

type Props = {
  totalPrice: number;
  totalQuantity: number;
  onCheckout: () => void;
};

export const CartSummary: React.FC<Props> = ({
  totalPrice,
  totalQuantity,
  onCheckout,
}) => (
  <div className={styles.summary}>
    <div className={styles.total}>
      <p className={styles.price}>${totalPrice}</p>
      <p className={styles.count}>
        Total for {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
      </p>
    </div>

    <button type="button" className={styles.checkout} onClick={onCheckout}>
      Checkout
    </button>
  </div>
);
