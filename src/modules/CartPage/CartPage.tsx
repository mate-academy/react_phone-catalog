import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './CartPage.module.scss';
import chevronUpIcon from '@/icons/Arrow_Up.svg';
import closeIcon from '@/icons/Close.svg';
import { Breadcrumbs } from '@/modules/shared/components/Breadcrumbs';
import { useStore } from '@/modules/shared/context/StoreContext';
import { Product } from '@/types/Product';

const getProductKey = (product: Pick<Product, 'id' | 'itemId'>): string =>
  String(product.itemId ?? product.id);

export const CartPage = () => {
  const navigate = useNavigate();
  const {
    products,
    cartQuantities,
    onRemoveFromCart,
    onUpdateQuantity,
    onClearCart,
  } = useStore();

  const cartItems = useMemo(() => {
    return Object.entries(cartQuantities)
      .map(([key, quantity]) => {
        const product = products.find(
          item => getProductKey(item) === key || String(item.id) === key,
        );

        if (!product) {
          return null;
        }

        return {
          key,
          product,
          quantity,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [products, cartQuantities]);

  const totalPrice = useMemo(
    () =>
      cartItems.reduce(
        (sum, { product, quantity }) => sum + product.price * quantity,
        0,
      ),
    [cartItems],
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, { quantity }) => sum + quantity, 0),
    [cartItems],
  );

  const handleCheckout = () => {
    const confirmed = window.confirm(
      'Checkout is not implemented yet. Do you want to clear the Cart?',
    );

    if (confirmed) {
      onClearCart();
    }
  };

  return (
    <section className={styles.cart}>
      <Breadcrumbs
        items={[{ label: 'Cart' }]}
        className={styles.cart__breadcrumbs}
      />

      <button
        type="button"
        className={styles.cart__back}
        onClick={() => navigate('/')}
      >
        <img
          src={chevronUpIcon}
          alt=""
          aria-hidden="true"
          className={styles.cart__backIcon}
        />
        <span className="text-small">Back</span>
      </button>

      <h1 className={styles.cart__title}>Cart</h1>
      {totalItems > 0 && (
        <p className={`text-small ${styles.cart__count}`}>
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </p>
      )}

      {cartItems.length === 0 ? (
        <p className={styles.cart__empty}>Your cart is empty</p>
      ) : (
        <div className={styles.cart__content}>
          <ul className={styles.cart__list}>
            {cartItems.map(({ key, product, quantity }) => (
              <li key={key} className={styles.cartItem}>
                <div className={styles.cartItem__top}>
                  <button
                    type="button"
                    className={styles.cartItem__remove}
                    aria-label={`Remove ${product.name}`}
                    onClick={() => onRemoveFromCart(key)}
                  >
                    {closeIcon ? (
                      <img src={closeIcon} alt="" aria-hidden="true" />
                    ) : (
                      '×'
                    )}
                  </button>

                  <Link
                    to={`/${product.category}/${product.itemId ?? product.id}`}
                    className={styles.cartItem__imageLink}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className={styles.cartItem__image}
                    />
                  </Link>

                  <Link
                    to={`/${product.category}/${product.itemId ?? product.id}`}
                    className={styles.cartItem__name}
                  >
                    {product.name}
                  </Link>
                </div>

                <div className={styles.cartItem__bottom}>
                  <div className={styles.cartItem__quantity}>
                    <button
                      type="button"
                      className={styles.cartItem__qtyBtn}
                      aria-label="Decrease quantity"
                      disabled={quantity <= 1}
                      onClick={() => onUpdateQuantity(key, -1)}
                    >
                      −
                    </button>

                    <span className={styles.cartItem__qtyValue}>
                      {quantity}
                    </span>

                    <button
                      type="button"
                      className={styles.cartItem__qtyBtn}
                      aria-label="Increase quantity"
                      onClick={() => onUpdateQuantity(key, 1)}
                    >
                      +
                    </button>
                  </div>

                  <p className={styles.cartItem__price}>
                    ${product.price * quantity}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <aside className={styles.summary}>
            <p className={styles.summary__price}>${totalPrice}</p>
            <p className={styles.summary__count}>
              Total for {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </p>

            <div className={styles.summary__divider} />

            <button
              type="button"
              className={styles.summary__checkout}
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
};
