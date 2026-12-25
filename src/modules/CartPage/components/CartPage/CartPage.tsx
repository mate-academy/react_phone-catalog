import styles from './CartPage.module.scss';
import { useCart } from '../../../shared/context/CartProvider';

import classNames from 'classnames';
import { BackButton } from '../../../shared/components/BackButton';

export const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    changeQuantity,
    clearCart,
    totalQuantity,
    totalPrice,
  } = useCart();

  const handleCheckout = () => {
    if (
      window.confirm(
        'Checkout is not implemented yet. Do you want to clear the Cart?',
      )
    ) {
      clearCart();
    }
  };

  return (
    <div className={styles.cart}>
      <h1 className={styles.cart__pageName}>cart</h1>
      <div className={styles.cart__location}>
        <BackButton />
      </div>

      <h2 className={styles.cart__title}>Cart</h2>

      {cartItems.length === 0 && (
        <div className={styles.cart__empty}>
          <h3 className={styles['cart__empty-title']}>Your cart is empty</h3>
          <img
            className={styles['cart__empty-image']}
            src="img/cart-is-empty.png"
            alt=""
          />
        </div>
      )}

      {cartItems.length !== 0 && (
        <>
          <div className={styles.cart__items}>
            {cartItems.map(item => (
              <div className={styles.cart__item} key={item.id}>
                <button
                  className={styles['cart__item-removeButton']}
                  type="button"
                  aria-label="Remove from cart"
                  onClick={() => removeFromCart(item.id)}
                >
                  <span className={styles['cart__item-removeButton-icon']} />
                </button>

                <img
                  className={styles['cart__item-image']}
                  src={item.product.image}
                  alt={item.product.name}
                />

                <h3 className={styles['cart__item-title']}>
                  {item.product.name}
                </h3>

                <div className={styles['cart__item-summary']}>
                  <div className={styles['cart__item-quantityContainer']}>
                    <button
                      className={styles['cart__item-quantityButton']}
                      type="button"
                      disabled={item.quantity === 1}
                      onClick={() => changeQuantity(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      <span
                        className={classNames(
                          styles['cart__item-quantityButton-icon'],
                          styles['cart__item-quantityButton-icon--minus'],
                        )}
                      />
                    </button>

                    <p className={styles['cart__item-quantity']}>
                      {item.quantity}
                    </p>

                    <button
                      className={styles['cart__item-quantityButton']}
                      type="button"
                      onClick={() => changeQuantity(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      <span
                        className={classNames(
                          styles['cart__item-quantityButton-icon'],
                          styles['cart__item-quantityButton-icon--plus'],
                        )}
                      />
                    </button>
                  </div>

                  <h3 className={styles['cart__item-totalPrice']}>
                    ${item.product.price * item.quantity}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cart__checkout}>
            <h2 className={styles['cart__checkout-totalSum']}>${totalPrice}</h2>

            <p className={styles['cart__checkout-totalItems']}>
              Total for {totalQuantity} items
            </p>

            <button
              className={styles['cart__checkout-button']}
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};
