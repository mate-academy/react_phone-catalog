import { useMemo } from 'react';

import styles from './CartPage.module.scss';
import { useCart } from '../../../shared/context/CartProvider';
import { useProducts } from '../../../shared/hooks/useProducts';
import { ErrorMessage } from '../../../shared/components/ErrorMessage';
import { Loader } from '../../../shared/components/Loader';

import removeButton from '../../../shared/images/icons/close.svg';
import plusButton from '../../../shared/images/icons/plus.svg';
import minusButton from '../../../shared/images/icons/minus.svg';

export const CartPage = () => {
  const { products: allProducts, isLoading, hasError, reload } = useProducts();
  const { cartItems } = useCart();
  const products = useMemo(() => {
    return allProducts.filter(product =>
      cartItems.some(item => item.id === product.itemId),
    );
  }, [allProducts, cartItems]);

  return (
    <div className={styles.cart}>
      <h1 className={styles.cart__pageName}>cart</h1>
      <div className={styles.cart__location}>home {'>'} cart</div>

      {isLoading && (
        <div className={styles.cart__notify}>
          <Loader />
        </div>
      )}
      {hasError && <ErrorMessage onReload={reload} />}
      {!isLoading && !hasError && products.length === 0 && (
        <h2 className={styles.cart__notify}>There are no cart yet</h2>
      )}

      {!isLoading && !hasError && products.length !== 0 && (
        <>
          <h2 className={styles.cart__title}>Cart</h2>

          <div className={styles.cart__items}>
            {cartItems.map(item => (
              <div className={styles.cart__item} key={item.id}>
                <button
                  className={styles['cart__item-removeButton']}
                  type="button"
                >
                  <img
                    className={styles['cart__item-button-icon']}
                    src={removeButton}
                    alt=""
                  />
                </button>

                <img
                  className={styles['cart__item-image']}
                  src={item.product.image}
                  alt={item.product.name}
                />

                <h3 className={styles['cart__item-title']}>
                  {item.product.name}
                </h3>

                <div className={styles['cart__item-quantityContainer']}>
                  <button
                    className={styles['cart__item-quantity--button']}
                    type="button"
                  >
                    <img
                      className={styles['cart__item-button-icon']}
                      src={minusButton}
                      alt=""
                    />
                  </button>

                  <p className={styles['cart__item-quantity']}>
                    {item.quantity}
                  </p>

                  <button
                    className={styles['cart__item-quantity--button']}
                    type="button"
                  >
                    <img
                      className={styles['cart__item-button-icon']}
                      src={plusButton}
                      alt=""
                    />
                  </button>
                </div>

                <h3 className={styles['cart__item-totalPrice']}>
                  ${item.product.price * item.quantity}
                </h3>
              </div>
            ))}
          </div>

          <div className={styles.cart__checkout}>
            <h2 className={styles['cart__checkout-totalSum']}></h2>

            <p className={styles['cart__checkout-totalItems']}></p>

            <button className={styles['cart__checkout-button']}></button>
          </div>
        </>
      )}
    </div>
  );
};
