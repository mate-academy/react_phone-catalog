import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useBodyLock } from '../../hooks/useBodyLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { categories } from '../../services/products';
import { Icon } from '../Icon';
import { LogoMark } from '../Logo';
import { SearchOverlay } from '../SearchOverlay';
import { ThemeToggle } from '../ThemeToggle';
import styles from './Header.module.scss';

const Badge = ({ count }: { count: number }) => (
  <AnimatePresence initial={false}>
    {count > 0 && (
      <motion.span
        key={count}
        className={styles.badge}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.4, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 700, damping: 18 }}
        aria-hidden="true"
      >
        {count}
      </motion.span>
    )}
  </AnimatePresence>
);

export const Header = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { totalQuantity, openDrawer } = useCart();
  const { count } = useFavorites();

  useBodyLock(menuOpen);
  useFocusTrap(menuRef, menuOpen, () => setMenuOpen(false));

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(open => !open);
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.bar}`}>
          <Link to="/" className={styles.logo} aria-label="Nice Gadgets home">
            <LogoMark size={26} className={styles.mark} />
            Nice Gadgets
          </Link>

          <nav className={styles.nav} aria-label="Main">
            {categories.map(item => (
              <NavLink
                key={item.category}
                to={item.path}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.linkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <ThemeToggle />
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => setSearchOpen(true)}
              aria-label="Search (Ctrl K)"
            >
              <Icon name="search" />
            </button>
            <Link
              to="/favorites"
              className={styles.iconButton}
              aria-label={`Favorites, ${count} items`}
            >
              <Icon name="heart" />
              <Badge count={count} />
            </Link>
            <button
              type="button"
              className={styles.iconButton}
              onClick={openDrawer}
              aria-label={`Open bag, ${totalQuantity} items`}
              data-testid="bag-button"
            >
              <Icon name="bag" />
              <Badge count={totalQuantity} />
            </button>
            <button
              type="button"
              className={`${styles.iconButton} ${styles.menuButton}`}
              onClick={() => setMenuOpen(open => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            className={styles.sheet}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className={styles.sheetNav} aria-label="Mobile">
              {[
                { path: '/', label: 'Home' },
                ...categories.map(item => ({
                  path: item.path,
                  label: item.label,
                })),
                { path: '/favorites', label: 'Favorites' },
                { path: '/cart', label: 'Bag' },
              ].map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.4 }}
                >
                  <Link to={item.path}>{item.label}</Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
