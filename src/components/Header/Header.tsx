import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import classNames from 'classnames';
import { CATEGORIES } from '../../utils/categories';
import { capitalize } from '../../utils/capitalize';
import styles from './Header.module.scss';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';

const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  classNames(styles.navLink, { [styles.navLinkActive]: isActive });

const getActionClass = ({ isActive }: { isActive: boolean }) =>
  classNames(styles.action, { [styles.actionActive]: isActive });

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const { favorites } = useFavorites();
  const favoritesCount = favorites.length;

  const { totalCount: cartCount } = useCart();

  return (
    <header
      className={classNames(styles.header, { [styles.open]: isMenuOpen })}
    >
      <div className={styles.bar}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <img
            src={`${import.meta.env.BASE_URL}img/Logo.png`}
            alt="Nice Gadgets"
            className={styles.logoImg}
          />
        </Link>

        <button
          type="button"
          className={styles.burger}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(current => !current)}
        >
          <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`} />
        </button>
      </div>

      <div className={styles.menu}>
        <nav className={styles.nav}>
          <NavLink to="/" className={getNavLinkClass} onClick={closeMenu}>
            Home
          </NavLink>

          {CATEGORIES.map(category => (
            <NavLink
              key={category}
              to={`/${category}`}
              className={getNavLinkClass}
              onClick={closeMenu}
            >
              {capitalize(category)}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <NavLink
            to="/favorites"
            className={getActionClass}
            aria-label="Favorites"
            onClick={closeMenu}
          >
            <span className={styles.icon}>
              <i className="fa-regular fa-heart" />

              {favoritesCount > 0 && (
                <span className={styles.badge}>{favoritesCount}</span>
              )}
            </span>
          </NavLink>

          <NavLink
            to="/cart"
            className={getActionClass}
            aria-label="Cart"
            onClick={closeMenu}
          >
            <span className={styles.icon}>
              <i className="fa-solid fa-bag-shopping" />

              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </span>
          </NavLink>
        </div>
      </div>
    </header>
  );
};
