import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.scss';
import { useState, useEffect } from 'react';
import { MobileMenu } from '../MobileMenu';
import { useFavorites } from '../../hooks/useFavourites';
import { useCart } from '../../hooks/useCart';

const navigationItems = [
  { title: 'Home', path: '/' },
  { title: 'Phones', path: '/phones' },
  { title: 'Tablets', path: '/tablets' },
  { title: 'Accessories', path: '/accessories' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { favorites } = useFavorites();

  const handleOpenMenu = () => {
    setIsMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const tabletWidth = window.matchMedia('(min-width: 640px)');

    const handleWidthChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    tabletWidth.addEventListener('change', handleWidthChange);

    return () => {
      tabletWidth.removeEventListener('change', handleWidthChange);
    };
  }, []);

  const { cart } = useCart();

  const cartQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoLink}>
        <img
          src={`${import.meta.env.BASE_URL}img/logo.svg`}
          alt="Nice Gadgets — Home"
          className={styles.logo}
          width={80}
          height={28}
        />
      </Link>
      <nav aria-label="Main navigation" className={styles.navigation}>
        {navigationItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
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
      <button
        type="button"
        className={styles.menuButton}
        aria-label="Open menu"
        onClick={handleOpenMenu}
        aria-expanded={isMenuOpen}
      >
        <img
          src={`${import.meta.env.BASE_URL}img/icons/menu.svg`}
          alt=""
          width={16}
          height={16}
        />
      </button>
      {isMenuOpen && <MobileMenu onClose={handleCloseMenu} />}
    </header>
  );
};
