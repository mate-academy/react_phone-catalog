import { BackButton } from '../../components/BackButton';
import { useCart } from '../../hooks/useCart';
import { CartItem } from './Components/CartItem';
import { CartSummary } from './Components/CartSummary';

import styles from './CartPage.module.scss';

import { BASE_URL } from '../../constants/config';

export const CartPage = () => {
  const { cartItems, error } = useCart();

  const isCartEmpty = cartItems.length === 0;

  return (
    <section className={styles.cartPage}>
      <div className={styles.container}>
        <div className={styles.back}>
          <BackButton />
        </div>

        <h1 className={styles.title}>Cart</h1>

        {error && (
          <p className={styles.errorMessage} role="alert">
            {error}
          </p>
        )}

        {isCartEmpty ? (
          <div className={styles.emptyCart}>
            <p className={styles.emptyMessage}>Your cart is empty</p>
            <img
              src={`${BASE_URL}img/cart-is-empty.png`}
              alt=""
              className={styles.emptyImage}
            />
          </div>
        ) : (
          <div className={styles.cartContent}>
            <ul className={styles.cartList}>
              {cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>

            <CartSummary />
          </div>
        )}
      </div>
    </section>
  );
};
