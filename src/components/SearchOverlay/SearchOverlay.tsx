import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBodyLock } from '../../hooks/useBodyLock';
import { useCatalog } from '../../hooks/useCatalog';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { filterProductsByQuery, groupByModel } from '../../services/products';
import { formatCurrency } from '../../utils/format';
import { Icon } from '../Icon';
import styles from './SearchOverlay.module.scss';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const quickLinks = [
  'iPhone 17 Pro',
  'MacBook Air',
  'iPad Air',
  'Apple Watch',
  'AirPods',
];

export const SearchOverlay = ({ open, onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const panelRef = useRef<HTMLDivElement>(null);
  const { products } = useCatalog();

  useBodyLock(open);
  useFocusTrap(panelRef, open, onClose);

  const results = useMemo(() => {
    if (!query.trim()) {
      return [];
    }

    return groupByModel(filterProductsByQuery(products, query)).slice(0, 6);
  }, [products, query]);

  const submit = (value: string) => {
    const trimmed = value.trim();

    if (!trimmed) {
      return;
    }

    onClose();
    setQuery('');
    navigate(`/search?query=${encodeURIComponent(trimmed)}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={panelRef}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <form
              className={styles.form}
              role="search"
              onSubmit={event => {
                event.preventDefault();
                submit(query);
              }}
            >
              <Icon name="search" size={22} />
              <input
                data-autofocus
                type="search"
                className={styles.input}
                placeholder="Search products"
                value={query}
                onChange={event => setQuery(event.target.value)}
                aria-label="Search products"
                autoComplete="off"
              />
              <button
                type="button"
                className={styles.close}
                onClick={onClose}
                aria-label="Close search"
              >
                <Icon name="close" size={20} />
              </button>
            </form>

            <div className={styles.results} aria-live="polite">
              {!query.trim() && (
                <>
                  <p className={styles.label}>Quick links</p>
                  <ul className={styles.quick}>
                    {quickLinks.map(link => (
                      <li key={link}>
                        <button type="button" onClick={() => submit(link)}>
                          <Icon name="chevron-right" size={14} /> {link}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {query.trim() && results.length === 0 && (
                <p className={styles.empty}>No results for “{query}”.</p>
              )}
              {results.length > 0 && (
                <>
                  <p className={styles.label}>Products</p>
                  <ul className={styles.list}>
                    {results.map(product => (
                      <li key={product.itemId}>
                        <Link
                          to={`/product/${product.itemId}`}
                          onClick={() => {
                            onClose();
                            setQuery('');
                          }}
                        >
                          <img
                            src={product.image}
                            alt=""
                            width={48}
                            height={48}
                          />
                          <span className={styles.name}>{product.name}</span>
                          <span className={styles.price}>
                            {formatCurrency(product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="link-arrow"
                    onClick={() => submit(query)}
                  >
                    See all results <Icon name="chevron-right" size={14} />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
