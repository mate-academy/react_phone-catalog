import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import classNames from 'classnames';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useTheme } from '../../context/ThemeContext';
import { Logo } from '../Logo';
import { Icon } from '../Icon';
import { IconLink } from '../IconLink';
import { SearchField } from '../SearchField';
import styles from './Header.module.scss';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/phones', label: 'Phones' },
  { to: '/tablets', label: 'Tablets' },
  { to: '/accessories', label: 'Accessories' },
];

const SEARCH_PLACEHOLDERS: Record<string, string> = {
  '/phones': 'Search in phones...',
  '/tablets': 'Search in tablets...',
  '/accessories': 'Search in accessories...',
  '/favorites': 'Search in favourites...',
};

const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  classNames(styles.navLink, { [styles.navLinkActive]: isActive });

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const { totalQuantity } = useCart();
  const { favorites } = useFavorites();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const searchPlaceholder = SEARCH_PLACEHOLDERS[pathname];

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const themeButton = (
    <button
      type="button"
      className={styles.iconButton}
      onClick={toggleTheme}
      aria-label={
        theme === 'light' ? 'Enable dark theme' : 'Enable light theme'
      }
    >
      <Icon name={theme === 'light' ? 'moon' : 'sun'} />
    </button>
  );

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logo className={styles.logo} />

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={getNavLinkClass} end={to === '/'}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          {searchPlaceholder && (
            <SearchField
              key={pathname}
              placeholder={searchPlaceholder}
              className={styles.search}
            />
          )}

          {themeButton}

          <IconLink
            to="/favorites"
            icon="heart"
            label="Favourites"
            count={favorites.length}
            className={styles.desktopCell}
          />
          <IconLink
            to="/cart"
            icon="cart"
            label="Cart"
            count={totalQuantity}
            className={styles.desktopCell}
          />

          <button
            type="button"
            className={classNames(styles.iconButton, styles.menuButton)}
            onClick={() => setIsMenuOpen(current => !current)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {searchPlaceholder && !isMenuOpen && (
        <SearchField
          key={`${pathname}-mobile`}
          placeholder={searchPlaceholder}
          className={styles.mobileSearch}
        />
      )}

      {isMenuOpen && (
        <div className={styles.menu}>
          <nav aria-label="Mobile navigation">
            <ul className={styles.menuList}>
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} className={getNavLinkClass} end={to === '/'}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.menuFooter}>
            <IconLink
              to="/favorites"
              icon="heart"
              label="Favourites"
              count={favorites.length}
              className={styles.menuCell}
            />
            <IconLink
              to="/cart"
              icon="cart"
              label="Cart"
              count={totalQuantity}
              className={styles.menuCell}
            />
          </div>
        </div>
      )}
    </header>
  );
};
