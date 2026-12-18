import { useState } from 'react';

import { useShop } from '../../context/ShopContext';

import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';

export const Cart = () => {
  const { cart, removeCart, changeQty, clearCart } = useShop();

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const qty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [confirm, setConfirm] = useState(false);

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: 'Cart' }]} />

      <h1>Cart</h1>

      {!cart.length ? (
        <div className="empty">
          <img src="/img/cart-is-empty.png" alt="Empty cart" />

          <h2>Your cart is empty</h2>
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            {cart.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <button
                  className="remove"
                  onClick={() => removeCart(product.id)}
                >
                  ×
                </button>

                <img src={`/${product.image}`} alt={product.name} />

                <b>{product.name}</b>

                <div className="quantity">
                  <button onClick={() => changeQty(product.id, quantity - 1)}>
                    −
                  </button>

                  {quantity}

                  <button onClick={() => changeQty(product.id, quantity + 1)}>
                    +
                  </button>
                </div>

                <strong>${product.price * quantity}</strong>
              </article>
            ))}
          </div>

          <aside>
            <h2>${total}</h2>

            <p>{`Total for ${qty} items`}</p>

            <button className="checkout" onClick={() => setConfirm(true)}>
              Checkout
            </button>
          </aside>
        </div>
      )}

      {confirm && (
        <div className="overlay">
          <div className="dialog">
            <p>
              Checkout is not implemented yet. Do you want to clear the Cart?
            </p>

            <button
              onClick={() => {
                clearCart();
                setConfirm(false);
              }}
            >
              Confirm
            </button>

            <button onClick={() => setConfirm(false)}>Cancel</button>
          </div>
        </div>
      )}
    </main>
  );
};
