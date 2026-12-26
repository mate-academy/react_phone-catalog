import { useEffect, useState } from 'react';
import { NavLink, useMatch } from 'react-router-dom';
import cartIcon from '../../images/icons/cart.svg';
import closeIcon from '../../images/icons/close.svg';
import favouritesIcon from '../../images/icons/favourites.svg';
import menuIcon from '../../images/icons/menu.svg';
import logoIcon from '../../images/Logo.png';
import styles from './Header.module.scss';
import { useFavorites } from '../../context/FavoritesProvider';
import classNames from 'classnames';
import { useCart } from '../../context/CartProvider';
import { useProducts } from '../../hooks/useProducts';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { favorites } = useFavorites();
  const { totalQuantity } = useCart();
  const { products } = useProducts();
  const match = useMatch('/product/:productId');
  const productCategory = products.find(
    product => product.itemId === match?.params.productId,
  )?.category;

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    // same width as $tablet-min-width
    const tablet = window.matchMedia('(min-width: 640px)');

    document.body.style.overflow = 'hidden';
    tablet.addEventListener('change', closeMenu);

    return () => {
      document.body.style.overflow = '';
      tablet.removeEventListener('change', closeMenu);
    };
  }, [isMenuOpen]);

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

      <div
        className={classNames(styles.header__menu, {
          [styles['header__menu--open']]: isMenuOpen,
        })}
      >
        <nav className={styles.header__nav} aria-label="Main navigation">
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              className={({ isActive }) =>
                classNames(styles['header__nav-link'], {
                  [styles['header__nav-link--active']]:
                    isActive || to === `/${productCategory}`,
                })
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
            className={({ isActive }) =>
              classNames(styles.header__action, {
                [styles['header__action--active']]: isActive,
              })
            }
            to="/favorites"
            onClick={closeMenu}
            aria-label="Favorites"
          >
            <img
              className={styles['header__action-icon']}
              src={favouritesIcon}
              alt=""
            />
            {favorites.length > 0 && (
              <span className={styles['header__action-notify']}>
                {favorites.length}
              </span>
            )}
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              classNames(styles.header__action, {
                [styles['header__action--active']]: isActive,
              })
            }
            to="/cart"
            onClick={closeMenu}
            aria-label="Shopping cart"
          >
            <img
              className={styles['header__action-icon']}
              src={cartIcon}
              alt=""
            />
            {totalQuantity > 0 && (
              <span className={styles['header__action-notify']}>
                {totalQuantity}
              </span>
            )}
          </NavLink>
        </div>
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
