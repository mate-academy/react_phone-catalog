import React from 'react';
import { useCart } from '../shared/context/CartContext';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './CartPage.module.scss';

export const CartPage: React.FC = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className={styles.cartPage}>
      <button
        type="button"
        className={styles.backButton}
        onClick={() => {
          if (location.key !== 'default') {
            navigate(-1);
          } else {
            navigate('/');
          }
        }}
      >
        <img
          className={styles.iconArrow}
          src="./img/icons/Arrow.svg"
          alt="back"
        />
        <span>Back</span>
      </button>

      <h1 className={styles.title}>Cart</h1>

      {cartItems.length === 0 ? (
        <p className={styles.emptyMessage}>Your cart is empty</p>
      ) : (
        <div className={styles.cartContent}>
          <div className={styles.cartItemsList}>
            {cartItems.map(({ product, quantity }) => (
              <div className={styles.cartItem} key={product.itemId}>
                <div className={styles.itemTop}>
                  <button
                    className={styles.removeButton}
                    type="button"
                    onClick={() => removeFromCart(product.itemId)}
                  >
                    <img src="./img/icons/Cart_Close.svg" alt="close" />
                  </button>

                  <img
                    className={styles.productImage}
                    src={`./${product.image}`}
                    alt={product.name}
                  />

                  <h2 className={styles.productName}>{product.name}</h2>
                </div>

                <div className={styles.itemBottom}>
                  <div className={styles.quantityControls}>
                    <button
                      className={styles.quantityButton}
                      type="button"
                      onClick={() => decreaseQuantity(product.itemId)}
                      disabled={quantity === 1}
                    >
                      <img src="./img/icons/Minus.svg" alt="minus" />
                    </button>

                    <span className={styles.quantity}>{quantity}</span>

                    <button
                      className={styles.quantityButton}
                      type="button"
                      onClick={() => increaseQuantity(product.itemId)}
                    >
                      <img src="./img/icons/Plus.svg" alt="plus" />
                    </button>
                  </div>

                  <p className={styles.productPrice}>${product.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cartSummary}>
            <h2 className={styles.totalPrice}>${totalPrice}</h2>

            <p className={styles.totalItems}>
              Total for {totalAmount} {totalAmount === 1 ? 'item' : 'items'}
            </p>

            <div className={styles.summaryDivider} />

            <button
              className={styles.clearCartButton}
              type="button"
              onClick={clearCart}
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
