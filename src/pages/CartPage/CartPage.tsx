import { CartProduct } from '../../components/CartProduct';
import { useCart } from '../../context/CartContext';
import style from './CartPage.module.scss';
import { BackButton } from '../../components/BackButton';

export const CartPage = () => {
  const { cartItems, totalPrice, totalQuantity, clearCart } = useCart();

  const handleCheckout = () => {
    const isConfirmed = window.confirm(
      'Checkout is not implemented yet. Do you want to clear the Cart?',
    );

    if (isConfirmed) {
      clearCart();
    }
  };

  return (
    <div className={style.page}>
      <div className={style.page__back}>
        <BackButton />
      </div>

      <h1 className={style.page__title}>Cart</h1>

      {cartItems.length === 0 ? (
        <div className={style.page__empty}>
          <h3 className={style.page__emptyTitle}>Your cart is empty</h3>
          <img
            src="./img/cart-is-empty.png"
            alt="Your cart is empty"
            className={style.page__emptyImg}
          />
        </div>
      ) : (
        <div className={style.page__content}>
          <div className={style.page__cards}>
            {cartItems.map(cartItem => (
              <CartProduct key={cartItem.id} cartItem={cartItem} />
            ))}
          </div>

          <div className={style.page__total}>
            <div className={style.page__totalContent}>
              <span className={style.page__totalPrice}>{`$${totalPrice}`}</span>
              <span className={style.page__totalQuantity}>
                {totalQuantity === 1
                  ? `Total for ${totalQuantity} item`
                  : `Total for ${totalQuantity} items`}
              </span>
              <div className={style.page__totalStrip}></div>
              <button
                type="button"
                className={style.page__totalButton}
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
