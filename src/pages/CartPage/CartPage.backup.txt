import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import './CartPage.scss';

type CartProduct = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

const initialProducts: CartProduct[] = [
  {
    id: 1,
    name: 'Apple iPhone 14 Pro 128GB Space Black',
    price: 999,
    quantity: 1,
    image: '/img/phones/apple-iphone-14-pro/spaceblack/00.webp',
  },
  {
    id: 2,
    name: 'Apple iPhone 14 128GB Purple',
    price: 859,
    quantity: 1,
    image: '/img/phones/apple-iphone-14/purple/00.webp',
  },
  {
    id: 3,
    name: 'Apple iPhone 11 Pro Max 64GB Gold',
    price: 799,
    quantity: 1,
    image: '/img/phones/apple-iphone-11-pro-max/gold/00.webp',
  },
];

export const CartPage = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState(initialProducts);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const changeQuantity = (id: number, difference: number) => {
    setProducts(currentProducts => {
      const updatedProducts = currentProducts.map(product => {
        if (product.id !== id) {
          return product;
        }

        return {
          ...product,
          quantity: Math.max(1, product.quantity + difference),
        };
      });

      return updatedProducts;
    });
  };

  const removeProduct = (id: number) => {
    setProducts(currentProducts =>
      currentProducts.filter(product => product.id !== id),
    );
  };

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const confirmCheckout = () => {
    setProducts([]);
    setIsCheckoutOpen(false);
  };

  const cancelCheckout = () => {
    setIsCheckoutOpen(false);
  };

  const totalPrice = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  const totalItems = products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  return (
    <section className="cart-page">
      <div className="cart-page__container">
        <button
          type="button"
          className="cart-page__back"
          onClick={() => navigate('/')}
        >
          ‹ Back
        </button>

        <h1 className="cart-page__title">Cart</h1>

        {products.length === 0 ? (
          <div className="cart-page__empty">
            <img src="/img/cart-is-empty.png" alt="Empty cart" />
            <p>Your cart is empty</p>
          </div>
        ) : (
          <div className="cart-page__content">
            <div className="cart-page__items">
              {products.map(product => (
                <article className="cart-page__item" key={product.id}>
                  <button
                    type="button"
                    className="cart-page__remove"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => removeProduct(product.id)}
                  >
                    ×
                  </button>

                  <div className="cart-page__image">
                    <img src={product.image} alt={product.name} />
                  </div>

                  <p className="cart-page__name">{product.name}</p>

                  <div className="cart-page__quantity">
                    <button
                      type="button"
                      disabled={product.quantity === 1}
                      onClick={() => changeQuantity(product.id, -1)}
                    >
                      −
                    </button>

                    <span>{product.quantity}</span>

                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  <p className="cart-page__price">
                    ${product.price * product.quantity}
                  </p>
                </article>
              ))}
            </div>

            <aside className="cart-page__summary">
              <h2 className="cart-page__total">${totalPrice}</h2>

              <p className="cart-page__total-label">
                Total for {totalItems} items
              </p>

              <div className="cart-page__divider" />

              <button
                type="button"
                className="cart-page__checkout"
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </aside>
          </div>
        )}
      </div>

      {isCheckoutOpen && (
        <div className="cart-page__overlay">
          <div
            className="cart-page__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            <h2 id="checkout-title">Confirm checkout</h2>

            <p>
              Your total is ${totalPrice}. Do you want to complete your
              purchase?
            </p>

            <div className="cart-page__modal-actions">
              <button
                type="button"
                className="cart-page__cancel"
                onClick={cancelCheckout}
              >
                Cancel
              </button>

              <button
                type="button"
                className="cart-page__confirm"
                onClick={confirmCheckout}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
