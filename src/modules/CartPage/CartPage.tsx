import { useState } from 'react';
import { LuChevronLeft } from 'react-icons/lu';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartItem } from './components/CartItem';
import { CheckoutDialog } from './components/CheckoutDialog';
import { getAssetUrl } from '../../utils/getAssetUrl';
import styles from './CartPage.module.scss';

export function CartPage() {
  const navigate = useNavigate();
  const { items, totalPrice, totalQuantity, clearCart } = useCart();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleConfirm = () => {
    clearCart();
    setIsDialogOpen(false);
  };

  return (
    <main className={styles.cart}>
      <div className="container">
        <button
          type="button"
          className={styles.cart__back}
          onClick={() => navigate(-1)}
        >
          <LuChevronLeft />
          <span>Back</span>
        </button>

        <h1 className={styles.cart__title}>Cart</h1>

        {items.length === 0 ? (
          <div className={styles.cart__empty}>
            <p>Your cart is empty</p>
            <img src={getAssetUrl('img/cart-is-empty.png')} alt="" />
          </div>
        ) : (
          <div className={styles.cart__content}>
            <ul className={styles.cart__items}>
              {items.map(item => (
                <CartItem item={item} key={item.id} />
              ))}
            </ul>

            <div className={styles.cart__summary}>
              <p className={styles.cart__total}>${totalPrice}</p>
              <p className={styles.cart__quantity}>
                Total for {totalQuantity}{' '}
                {totalQuantity === 1 ? 'item' : 'items'}
              </p>
              <button
                type="button"
                className={styles.cart__checkout}
                onClick={() => setIsDialogOpen(true)}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>

      {isDialogOpen && (
        <CheckoutDialog
          onConfirm={handleConfirm}
          onCancel={() => setIsDialogOpen(false)}
        />
      )}
    </main>
  );
}
