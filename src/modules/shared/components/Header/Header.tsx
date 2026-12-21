import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import cartIcon from '../../images/icons/cart.svg';
import closeIcon from '../../images/icons/close.svg';
import favouritesIcon from '../../images/icons/favourites.svg';
import menuIcon from '../../images/icons/menu.svg';
import logoIcon from '../../images/Logo.png';
import styles from './Header.module.scss';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/phones', label: 'Phones' },
    { to: '/tablets', label: 'Tablets' },
    { to: '/accessories', label: 'Accessories' },
  ];

  return (
    <header className={styles.header}>
      <NavLink
        className={styles.header__logo}
        to="/"
        aria-label="Nice Gadgets home"
        onClick={closeMenu}
      >
        <img
          className={styles['header__logo-image']}
          src={logoIcon}
          alt="Nice Gadgets"
        />
      </NavLink>

      <nav
        className={`${styles.header__nav}${isMenuOpen ? ` ${styles['header__nav--open']}` : ''}`}
        aria-label="Main navigation"
      >
        {navItems.map(({ to, label, end }) => (
          <NavLink
            key={to}
            className={({ isActive }) =>
              `${styles['header__nav-link']}${isActive ? ` ${styles['header__nav-link--active']}` : ''}`
            }
            to={to}
            end={end}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.header__actions}>
        <NavLink
          className={styles.header__action}
          to="/favorites"
          aria-label="Favorites"
        >
          <img
            className={styles['header__action-icon']}
            src={favouritesIcon}
            alt=""
          />
        </NavLink>
        <NavLink
          className={styles.header__action}
          to="/cart"
          aria-label="Shopping cart"
        >
          <img
            className={styles['header__action-icon']}
            src={cartIcon}
            alt=""
          />
        </NavLink>
      </div>

      <button
        className={styles['header__menu-button']}
        type="button"
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <img src={isMenuOpen ? closeIcon : menuIcon} alt="" />
      </button>
    </header>
  );
};
