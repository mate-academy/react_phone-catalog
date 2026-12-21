import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { QuantityStepper } from '../../components/QuantityStepper';
import { useCart } from '../../contexts/CartContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import { PROMO_CODES } from '../../contexts/cartLogic';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getColorName } from '../../utils/colors';
import { formatCurrency } from '../../utils/format';
import styles from './CartPage.module.scss';

export const CartPage = () => {
  const {
    items,
    changeQuantity,
    removeFromCart,
    subtotal,
    discount,
    shipping,
    total,
    savings,
    totalQuantity,
    promo,
    applyPromo,
    removePromo,
  } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [code, setCode] = useState('');
  const [promoError, setPromoError] = useState('');

  useDocumentTitle('Bag');

  const submitPromo = (event: FormEvent) => {
    event.preventDefault();

    if (applyPromo(code)) {
      setPromoError('');
      setCode('');
    } else {
      setPromoError('This code is not valid');
    }
  };

  const saveForLater = (id: string) => {
    if (!isFavorite(id)) {
      toggleFavorite(id);
    }

    removeFromCart(id);
  };

  if (!items.length) {
    return (
      <div className="container page">
        <div className="empty-state">
          <Icon name="bag" size={56} />
          <h2>Your bag is empty</h2>
          <p>Free delivery on orders over $500.</p>
          <Link to="/phones" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`container page ${styles.page}`}>
      <h1 className="page-title">Review your bag</h1>
      <p className="page-subtitle">
        {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
      </p>

      <div className={styles.layout}>
        <ul className={styles.list}>
          <AnimatePresence initial={false}>
            {items.map(item => (
              <motion.li
                key={item.id}
                layout
                className={styles.item}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40, height: 0, paddingBlock: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                data-testid="cart-item"
              >
                <Link to={`/product/${item.id}`} className={styles.thumb}>
                  <img
                    src={item.product.image}
                    alt=""
                    width={120}
                    height={120}
                  />
                </Link>
                <div className={styles.info}>
                  <Link to={`/product/${item.id}`} className={styles.name}>
                    {item.product.name}
                  </Link>
                  <p className={styles.variant}>
                    {[
                      item.product.color && getColorName(item.product.color),
                      item.product.capacity,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  <div className={styles.links}>
                    <button type="button" onClick={() => saveForLater(item.id)}>
                      Save for later
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className={styles.side}>
                  <strong className={styles.price}>
                    {formatCurrency(item.product.price * item.quantity)}
                  </strong>
                  <QuantityStepper
                    value={item.quantity}
                    label={item.product.name}
                    onChange={next => changeQuantity(item.id, next)}
                  />
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <aside className={styles.summary} aria-label="Order summary">
          <h2>Summary</h2>

          {promo ? (
            <p className={styles.applied}>
              <span>
                <Icon name="check" size={16} /> {promo} ·{' '}
                {PROMO_CODES[promo].label}
              </span>
              <button type="button" onClick={removePromo}>
                Remove
              </button>
            </p>
          ) : (
            <form className={styles.promo} onSubmit={submitPromo}>
              <label className="visually-hidden" htmlFor="promo">
                Promo code
              </label>
              <input
                id="promo"
                value={code}
                onChange={event => {
                  setCode(event.target.value);
                  setPromoError('');
                }}
                placeholder="Promo code"
                aria-invalid={Boolean(promoError)}
                aria-describedby={promoError ? 'promo-error' : 'promo-hint'}
                autoComplete="off"
              />
              <button
                type="submit"
                className="btn btn-secondary btn-sm"
                disabled={!code.trim()}
              >
                Apply
              </button>
              <p
                id={promoError ? 'promo-error' : 'promo-hint'}
                className={promoError ? styles.error : styles.hint}
                role={promoError ? 'alert' : undefined}
              >
                {promoError || 'Try WELCOME10 or PORTFOLIO15'}
              </p>
            </form>
          )}

          <dl className={styles.totals}>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>
            {savings > 0 && (
              <div className={styles.green}>
                <dt>You save</dt>
                <dd>−{formatCurrency(savings)}</dd>
              </div>
            )}
            {discount > 0 && (
              <div className={styles.green}>
                <dt>Promo</dt>
                <dd>−{formatCurrency(discount)}</dd>
              </div>
            )}
            <div>
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</dd>
            </div>
            <div className={styles.total}>
              <dt>Total</dt>
              <dd data-testid="cart-total">{formatCurrency(total)}</dd>
            </div>
          </dl>

          <Link to="/checkout" className={`btn btn-primary ${styles.checkout}`}>
            Check out
          </Link>
          <Link to="/phones" className={`link-arrow ${styles.continue}`}>
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
};
