import { useEffect, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import type { NavigationItem } from '../../../../types/NavigationItem';
import { Link, NavLink } from 'react-router-dom';
import { Navigation } from './Navigation';
import styles from './Header.module.scss';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const { favoriteItems } = useFavorites();

  const navigation: NavigationItem[] = [
    { title: 'Home', path: '/' },
    { title: 'Phones', path: '/phones' },
    { title: 'Tablets', path: '/tablets' },
    { title: 'Accessories', path: '/accessories' },
  ];

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const favoritesCount = favoriteItems.length;

  return (
    <header className={styles.header}>
      <Link
        className={styles.header_logo}
        to="/"
        onClick={() => setIsMenuOpen(false)}
      >
        <img
          className={styles.header_logoImg}
          src="./img/icons/Logo.svg"
          alt="Nice Gadgets"
        />
      </Link>

      <nav className={styles.header_nav}>
        <Navigation
          items={navigation}
          listClassName={styles.header_navList}
          itemClassName={styles.header_navItem}
        />
      </nav>

      <div className={styles.header_actions}>
        <NavLink to="/favorites" className={styles.header_action}>
          <img
            className={styles.header_icon}
            src="./img/icons/Favorites.svg"
            alt="Favorites"
          />
          {favoritesCount > 0 && (
            <span className={styles.header_counter}>{favoritesCount}</span>
          )}
        </NavLink>

        <NavLink to="/cart" className={styles.header_action}>
          <img
            className={styles.header_icon}
            src="./img/icons/Cart.svg"
            alt="Cart"
          />

          {cartCount > 0 && (
            <span className={styles.header_counter}>{cartCount}</span>
          )}
        </NavLink>
      </div>

      <button
        type="button"
        className={styles.header_menuButton}
        onClick={() => setIsMenuOpen(prev => !prev)}
      >
        {isMenuOpen ? (
          <img
            className={styles.header_actionIcon}
            src="./img/icons/Close.svg"
            alt="Close button"
          />
        ) : (
          <img
            className={styles.header_actionIcon}
            src="./img/icons/Menu.svg"
            alt="Menu button"
          />
        )}
      </button>

      {isMenuOpen && (
        <nav className={styles.header_menuNav}>
          <Navigation
            items={navigation}
            listClassName={styles.header_menuList}
            itemClassName={styles.header_menuItem}
            onClick={() => setIsMenuOpen(false)}
          />

          <div className={styles.header_menuActions}>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                isActive
                  ? `${styles.header_menuIcon} ${styles.activeNav}`
                  : styles.header_menuIcon
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <img
                className={styles.header_icon}
                src="./img/icons/Favorites.svg"
                alt="Favorites button"
              />

              {favoritesCount > 0 && (
                <span className={styles.header_counter}>{favoritesCount}</span>
              )}
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive
                  ? `${styles.header_menuIcon} ${styles.activeNav}`
                  : styles.header_menuIcon
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <img
                className={styles.header_icon}
                src="./img/icons/Cart.svg"
                alt="Cart button"
              />

              {cartCount > 0 && (
                <span className={styles.header_counter}>{cartCount}</span>
              )}
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
};
