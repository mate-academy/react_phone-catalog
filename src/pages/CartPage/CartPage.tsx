import { Container } from '../../components/Container';
import { BackButton } from '../../components/BackButton';
import { StatusMessage } from '../../components/StatusMessage';
import { CloseIcon, MinusIcon, PlusIcon } from '../../components/Icons';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { assetUrl } from '../../utils/api';
import styles from './CartPage.module.scss';

export const CartPage = () => {
  const {
    items,
    totalPrice,
    totalQuantity,
    removeFromCart,
    changeQuantity,
    clearCart,
  } = useCart();

  const handleCheckout = () => {
    // eslint-disable-next-line no-alert
    const confirmed = window.confirm(
      'Checkout is not implemented yet. Do you want to clear the Cart?',
    );

    if (confirmed) {
      clearCart();
    }
  };

  return (
    <Container>
      <div className={styles.back}>
        <BackButton />
      </div>

      <h1 className={styles.title}>Cart</h1>

      {items.length === 0 ? (
        <StatusMessage
          title="Your cart is empty"
          image={assetUrl('img/cart-is-empty.png')}
        />
      ) : (
        <div className={styles.layout}>
          <ul className={styles.items}>
            {items.map(({ id, quantity, product }) => (
              <li key={id} className={styles.item}>
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`Remove ${product.name}`}
                  onClick={() => removeFromCart(id)}
                >
                  <CloseIcon />
                </button>

                <Link
                  to={`/product/${product.itemId}`}
                  className={styles.photo}
                >
                  <img src={assetUrl(product.image)} alt={product.name} />
                </Link>

                <Link to={`/product/${product.itemId}`} className={styles.name}>
                  {product.name}
                </Link>

                <div className={styles.counter}>
                  <button
                    type="button"
                    className={styles.step}
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => changeQuantity(id, -1)}
                  >
                    <MinusIcon />
                  </button>
                  <span className={styles.quantity}>{quantity}</span>
                  <button
                    type="button"
                    className={styles.step}
                    aria-label="Increase quantity"
                    onClick={() => changeQuantity(id, 1)}
                  >
                    <PlusIcon />
                  </button>
                </div>

                <p className={styles.price}>${product.price * quantity}</p>
              </li>
            ))}
          </ul>

          <aside className={styles.total}>
            <p className={styles.sum}>${totalPrice}</p>
            <p className={styles.count}>
              Total for {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
            </p>
            <hr className={styles.line} />
            <button
              type="button"
              className={styles.checkout}
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </Container>
  );
};
