import { AnimatePresence, motion } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { FREE_SHIPPING_FROM } from '../../contexts/cartLogic';
import { useBodyLock } from '../../hooks/useBodyLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { formatCurrency } from '../../utils/format';
import { Icon } from '../Icon';
import { QuantityStepper } from '../QuantityStepper';
import styles from './CartDrawer.module.scss';

export const CartDrawer = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    changeQuantity,
    removeFromCart,
    subtotal,
    totalQuantity,
  } = useCart();
  const panelRef = useRef<HTMLElement>(null);
  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  useBodyLock(isDrawerOpen);
  useFocusTrap(panelRef, isDrawerOpen, closeDrawer);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              closeDrawer();
            }
          }}
        >
          <motion.aside
            ref={panelRef}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 40 }}
          >
            <header className={styles.header}>
              <h2>
                Bag{' '}
                <span className={styles.count}>
                  {totalQuantity > 0 ? `(${totalQuantity})` : ''}
                </span>
              </h2>
              <button
                type="button"
                className={styles.close}
                onClick={closeDrawer}
                aria-label="Close bag"
                data-autofocus
              >
                <Icon name="close" size={20} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className={styles.empty}>
                <Icon name="bag" size={48} />
                <h3>Your bag is empty</h3>
                <p>Find something you love and it will show up here.</p>
                <Link
                  to="/phones"
                  className="btn btn-primary"
                  onClick={closeDrawer}
                >
                  Start shopping
                </Link>
              </div>
            ) : (
              <>
                <div className={styles.shipping}>
                  <p aria-live="polite">
                    {remaining > 0
                      ? `Add ${formatCurrency(remaining)} more for free shipping`
                      : 'You get free shipping 🎉'}
                  </p>
                  <div className={styles.track}>
                    <motion.div
                      className={styles.fill}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                <ul className={styles.list}>
                  <AnimatePresence initial={false}>
                    {items.map(item => (
                      <motion.li
                        key={item.id}
                        layout
                        className={styles.item}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 48, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          to={`/product/${item.id}`}
                          onClick={closeDrawer}
                          className={styles.thumb}
                        >
                          <img
                            src={item.product.image}
                            alt=""
                            width={72}
                            height={72}
                          />
                        </Link>
                        <div className={styles.info}>
                          <Link
                            to={`/product/${item.id}`}
                            onClick={closeDrawer}
                            className={styles.name}
                          >
                            {item.product.name}
                          </Link>
                          <div className={styles.row}>
                            <QuantityStepper
                              value={item.quantity}
                              label={item.product.name}
                              onChange={next => changeQuantity(item.id, next)}
                            />
                            <strong>
                              {formatCurrency(
                                item.product.price * item.quantity,
                              )}
                            </strong>
                          </div>
                        </div>
                        <button
                          type="button"
                          className={styles.remove}
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.product.name} from bag`}
                        >
                          <Icon name="trash" size={18} />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className={styles.footer}>
                  <div className={styles.subtotal}>
                    <span>Subtotal</span>
                    <strong>{formatCurrency(subtotal)}</strong>
                  </div>
                  <Link
                    to="/checkout"
                    className="btn btn-primary"
                    onClick={closeDrawer}
                  >
                    Check out
                  </Link>
                  <Link
                    to="/cart"
                    className="btn btn-secondary"
                    onClick={closeDrawer}
                  >
                    Review bag
                  </Link>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
