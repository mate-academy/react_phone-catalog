import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import classNames from 'classnames';

import { useCart } from '../../hooks/useCart';
import { useFavorites } from '../../hooks/useFavorites';

import styles from './Header.module.scss';

import { BASE_URL } from '../../constants/config';

const navigationItems = [
  { label: 'Home', path: '/' },
  { label: 'Phones', path: '/phones' },
  { label: 'Tablets', path: '/tablets' },
  { label: 'Accessories', path: '/accessories' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const { totalQuantity } = useCart();
  const { totalFavorites } = useFavorites();

  return (
    <>
      <header className={styles.header}>
        <NavLink
          to="/"
          className={styles.logoLink}
          aria-label="Go to home page"
        >
          <img
            src={`${BASE_URL}img/icons/logo.svg`}
            alt="Nice Gadgets"
            className={styles.logo}
          />
        </NavLink>

        <nav className={styles.navigation} aria-label="Main navigation">
          {navigationItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                classNames(styles.navLink, { [styles.active]: isActive })
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              classNames(styles.actionLink, {
                [styles.active]: isActive,
              })
            }
            aria-label={`Favourites, ${totalFavorites} items`}
          >
            <img
              src={`${BASE_URL}img/icons/favourites.svg`}
              alt=""
              className={styles.actionIcon}
            />

            {totalFavorites > 0 && (
              <span className={styles.counter}>{totalFavorites}</span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              classNames(styles.actionLink, {
                [styles.active]: isActive,
              })
            }
            aria-label={`Cart, ${totalQuantity} items`}
          >
            <img
              src={`${BASE_URL}img/icons/shopping-bag.svg`}
              alt=""
              className={styles.actionIcon}
            />
            {totalQuantity > 0 && (
              <span className={styles.counter}>{totalQuantity}</span>
            )}
          </NavLink>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-label={isMenuOpen ? 'Close menu' : 'Open Menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(current => !current)}
        >
          <img
            src={
              isMenuOpen
                ? `${BASE_URL}img/icons/close.svg`
                : `${BASE_URL}img/icons/menu.svg`
            }
            alt=""
          />
        </button>
      </header>

      {isMenuOpen && (
        <div id="mobile-menu" className={styles.mobileMenu}>
          <nav
            className={styles.mobileNavigation}
            aria-label="Mobile navigation"
          >
            {navigationItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  classNames(styles.mobileNavLink, {
                    [styles.mobileNavLinkActive]: isActive,
                  })
                }
                onClick={handleCloseMenu}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.mobileActions}>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                classNames(styles.mobileActionLink, {
                  [styles.mobileActionLinkActive]: isActive,
                })
              }
              aria-label={`Favourites, ${totalFavorites} items`}
              onClick={handleCloseMenu}
            >
              <img src={`${BASE_URL}img/icons/favourites.svg`} alt="" />

              {totalFavorites > 0 && (
                <span className={styles.counter}>{totalFavorites}</span>
              )}
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                classNames(styles.mobileActionLink, {
                  [styles.mobileActionLinkActive]: isActive,
                })
              }
              aria-label={`Cart, ${totalQuantity} items`}
              onClick={handleCloseMenu}
            >
              <img src={`${BASE_URL}img/icons/shopping-bag.svg`} alt="" />

              {totalQuantity > 0 && (
                <span className={styles.counter}>{totalQuantity}</span>
              )}
            </NavLink>
          </div>
        </div>
      )}
    </>
  );
};
