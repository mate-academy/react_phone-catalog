import { Link, NavLink } from 'react-router-dom';
import styles from './MobileMenu.module.scss';
import { useEffect } from 'react';
import { useFavorites } from '../../hooks/useFavourites';
import { useCart } from '../../hooks/useCart';

const navigationItems = [
  { title: 'Home', path: '/' },
  { title: 'Phones', path: '/phones' },
  { title: 'Tablets', path: '/tablets' },
  { title: 'Accessories', path: '/accessories' },
];

type Props = {
  onClose: () => void;
};

export const MobileMenu = ({ onClose }: Props) => {
  const { favorites } = useFavorites();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const { cart } = useCart();

  const cartQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className={styles.menu}>
      <div className={styles.topBar}>
        <Link to="/" onClick={onClose} className={styles.logoLink}>
          <img
            src={`${import.meta.env.BASE_URL}img/logo.svg`}
            alt="Nice Gadgets — Home"
            className={styles.logo}
          />
        </Link>

        <button
          type="button"
          onClick={onClose}
          className={styles.closeButton}
          aria-label="Close menu"
        >
          <img
            src={`${import.meta.env.BASE_URL}img/icons/close.svg`}
            alt=""
            width={16}
            height={16}
          />
        </button>
      </div>
      <nav className={styles.navigation} aria-label="Mobile navigation">
        {navigationItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {item.title}
          </NavLink>
        ))}
      </nav>
      <div className={styles.actions}>
        <NavLink
          to="/favorites"
          onClick={onClose}
          aria-label={`Favorites, ${favorites.length} items`}
          className={({ isActive }) =>
            isActive
              ? `${styles.actionLink} ${styles.actionActive}`
              : styles.actionLink
          }
        >
          <img
            src={`${import.meta.env.BASE_URL}img/icons/favorites.svg`}
            alt=""
            width={16}
            height={16}
          />
          {favorites.length > 0 && (
            <span className={styles.badge}>{favorites.length}</span>
          )}
        </NavLink>

        <NavLink
          to="/cart"
          onClick={onClose}
          aria-label={`Shopping cart, ${cartQuantity} items`}
          className={({ isActive }) =>
            isActive
              ? `${styles.actionLink} ${styles.actionActive}`
              : styles.actionLink
          }
        >
          <img
            src={`${import.meta.env.BASE_URL}img/icons/cart.svg`}
            alt=""
            width={16}
            height={16}
          />
          {cartQuantity > 0 && (
            <span className={styles.badge}>{cartQuantity}</span>
          )}
        </NavLink>
      </div>
    </div>
  );
};
