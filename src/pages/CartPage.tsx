import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts } from '../api/products';
import { ErrorState } from '../components/ErrorState';
import { Loader } from '../components/Loader';
import { PageTitle } from '../components/PageTitle';
import { useCart } from '../contexts/CartContext';
import type { Product } from '../types/Product';
import { publicAsset } from '../publicAsset';
import styles from './CartPage.module.scss';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    items,
    totalQuantity,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    getProducts()
      .then(data => {
        if (!isMounted) {
          return;
        }

        setProducts(data);
        setHasError(false);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setHasError(true);
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }

        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [reloadKey]);

  const cartRows = useMemo(() => {
    const map = new Map(
      products.map(product => [product.itemId, product] as const),
    );

    return items
      .map(item => {
        const product = map.get(item.itemId);

        if (!product) {
          return null;
        }

        return {
          itemId: item.itemId,
          quantity: item.quantity,
          product,
          subtotal: product.price * item.quantity,
        };
      })
      .filter(
        (
          row,
        ): row is {
          itemId: string;
          quantity: number;
          product: Product;
          subtotal: number;
        } => Boolean(row),
      );
  }, [items, products]);

  const totalPrice = cartRows.reduce((sum, row) => sum + row.subtotal, 0);

  const handleCheckout = () => {
    const shouldClear = window.confirm(
      'Checkout is not implemented yet. Do you want to clear the Cart?',
    );

    if (shouldClear) {
      clearCart();
    }
  };

  return (
    <div className="container">
      <button
        className={styles.back}
        type="button"
        onClick={() => navigate(-1)}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M9.5 4.5L6 8L9.5 11.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back
      </button>

      <PageTitle className={styles.title}>Cart</PageTitle>

      {isLoading && items.length > 0 && <Loader label="Loading cart..." />}
      {hasError && (
        <ErrorState
          message="Something went wrong. Please reload the page."
          onAction={() => setReloadKey(key => key + 1)}
        />
      )}

      {items.length === 0 ? (
        <p className={styles.state}>Your cart is empty</p>
      ) : !hasError ? (
        <div className={styles.content}>
          <div className={styles.list}>
            {cartRows.map(row => (
              <div className={styles.item} key={row.itemId}>
                <button
                  className={styles.remove}
                  type="button"
                  onClick={() => removeFromCart(row.itemId)}
                  aria-label="Remove item"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 5 10 10M15 5 5 15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <Link
                  className={styles.thumbLink}
                  to={`/product/${row.itemId}`}
                >
                  <img
                    className={styles.thumb}
                    src={publicAsset(row.product.image)}
                    alt={row.product.name}
                  />
                </Link>

                <Link className={styles.itemName} to={`/product/${row.itemId}`}>
                  {row.product.name}
                </Link>

                <div className={styles.controls}>
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(row.itemId)}
                    aria-label="Decrease quantity"
                    disabled={row.quantity === 1}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 8H12"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                  <span>{row.quantity}</span>
                  <button
                    type="button"
                    onClick={() => increaseQuantity(row.itemId)}
                    aria-label="Increase quantity"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 4V12M4 8H12"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <div className={styles.itemPrice}>${row.subtotal}</div>
              </div>
            ))}
          </div>

          <aside className={styles.summary}>
            <div>
              <div className={styles.totalPrice}>${totalPrice}</div>
              <div className={styles.totalQty}>
                Total for {totalQuantity}{' '}
                {totalQuantity === 1 ? 'item' : 'items'}
              </div>
            </div>

            <button
              className={`${styles.checkoutBtn} ${styles.checkout}`}
              type="button"
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </aside>
        </div>
      ) : null}
    </div>
  );
};
