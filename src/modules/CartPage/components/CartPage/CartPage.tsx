import { BackButton } from '../../../shared/components/BackButton';
import styles from './CartPage.module.scss';
import { CartList } from '../CartList';
import { useContext, useRef, useState } from 'react';
import { CartContext } from '../../../../contexts/CartContext';
import { getTotalItems } from '../../../../utils/getTotalItems';
import classNames from 'classnames';

export const CartPage = () => {
  const [removingItemId, setRemovingItemId] = useState<number | null>(null);

  const timerLoaderRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { cartItems, setCartItems } = useContext(CartContext);

  const removeCartItem = (currentItemId: number) => {
    if (timerLoaderRef.current) {
      clearTimeout(timerLoaderRef.current);
    }

    setRemovingItemId(currentItemId);

    timerLoaderRef.current = setTimeout(() => {
      setRemovingItemId(null);
      timerLoaderRef.current = null;

      setCartItems(prevItems => {
        const updatedItems = prevItems.filter(
          item => item.id !== currentItemId,
        );

        localStorage.setItem('cartItems', JSON.stringify(updatedItems));

        return updatedItems;
      });
    }, 500);
  };

  const changeQuantity = (currentItemId: number, change: number) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item.id === currentItemId
          ? { ...item, quantity: item.quantity + change }
          : item,
      );

      localStorage.setItem('cartItems', JSON.stringify(updatedItems));

      return updatedItems;
    });
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const handleCheckout = () => {
    const isConfirmed = confirm(
      'Checkout is not implemented yet. Do you want to clear the Cart?',
    );

    if (isConfirmed) {
      setCartItems([]);

      localStorage.setItem('cartItems', JSON.stringify([]));
    }
  };

  return (
    <div
      className={classNames(styles.container, {
        [styles.container_empty_cart]: !cartItems.length,
      })}
    >
      <div className={styles.back_button}>
        <BackButton />
      </div>

      <h1 className={styles.title}>Cart</h1>

      {!!cartItems.length ? (
        <>
          <div className={styles.products_wrapper}>
            <CartList
              items={cartItems}
              onRemove={removeCartItem}
              onChangeQuantity={changeQuantity}
              removingItemId={removingItemId}
            />
          </div>

          <div className={styles.checkout_container}>
            <p className={styles.total_price}>{`$${totalPrice}`}</p>

            <p
              className={styles.checkout_text}
            >{`Total for ${getTotalItems(cartItems)} items`}</p>

            <button className={styles.checkout_button} onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      ) : (
        <div className={styles.empty_cart_message}>Your cart is empty</div>
      )}
    </div>
  );
};
