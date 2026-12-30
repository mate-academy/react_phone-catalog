import { useCart } from '../../hooks/useCart';
import { useNavigate } from 'react-router-dom';
import styles from './CartPage.module.scss';
import { CartItem } from '../CartItem';

export const CartPage = () => {
  const { cart, dispatch } = useCart();

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  const navigate = useNavigate();

  const handleCheckout = () => {
    const shouldClear = window.confirm(
      'Checkout is not implemented yet. Do you want to clear the Cart?',
    );

    if (shouldClear) {
      dispatch({ type: 'clear' });
    }
  };

  return (
    <div className={styles.page}>
      <button
        type="button"
        className={styles.back}
        onClick={() => navigate(-1)}
      >
        <img
          src={`${import.meta.env.BASE_URL}img/icons/chevron-left.svg`}
          alt=""
          width={16}
          height={16}
        />
        Back
      </button>

      <h1 className={styles.title}>Cart</h1>

      {cart.length === 0 ? (
        <div className={styles.empty}>
          <p>Your cart is empty.</p>
          <img
            src={`${import.meta.env.BASE_URL}img/cart-is-empty.png`}
            alt=""
            width={288}
          />
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.items}>
            {cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <aside className={styles.summary}>
            <p className={styles.total}>${totalPrice}</p>

            <p className={styles.totalCount}>
              Total for {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
            </p>

            <div className={styles.checkoutArea}>
              <button
                type="button"
                className={styles.checkout}
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
