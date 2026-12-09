import React, { useCallback, useState } from 'react';
import { useCart } from '../shared/context/CartContext';
import { BackButton } from '../shared/components/BackButton';
import { Message } from '../shared/components/Message';
import { Modal } from '../shared/components/Modal';
import { CartItemCard } from './components/CartItemCard';
import { CartSummary } from './components/CartSummary';
import styles from './CartPage.module.scss';

export const CartPage: React.FC = () => {
  const { cartItems, totalPrice, totalQuantity, clearCart } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const confirmCheckout = () => {
    clearCart();
    closeModal();
  };

  return (
    <div className={styles.page}>
      <BackButton />
      <h1 className={styles.title}>Cart</h1>

      {cartItems.length ? (
        <div className={styles.content}>
          <ul className={styles.list}>
            {cartItems.map(item => (
              <li key={item.id}>
                <CartItemCard item={item} />
              </li>
            ))}
          </ul>

          <CartSummary
            totalPrice={totalPrice}
            totalQuantity={totalQuantity}
            onCheckout={() => setIsModalOpen(true)}
          />
        </div>
      ) : (
        <Message text="Your cart is empty" image="img/cart-is-empty.png" />
      )}

      {isModalOpen && (
        <Modal
          text="Checkout is not implemented yet. Do you want to clear the Cart?"
          confirmText="Clear the Cart"
          onConfirm={confirmCheckout}
          onCancel={closeModal}
        />
      )}
    </div>
  );
};
