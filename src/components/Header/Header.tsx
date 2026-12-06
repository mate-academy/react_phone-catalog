import { Link, NavLink, useLocation } from 'react-router-dom';
import style from './Header.module.scss';
import cn from 'classnames';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { to: '/', label: 'HOME' },
  { to: '/phones', label: 'PHONES' },
  { to: '/tablets', label: 'TABLETS' },
  { to: '/accessories', label: 'ACCESSORIES' },
];

const formatCount = (count: number) => (count > 99 ? '99+' : count);

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(style.nav__link, { [style['nav__link--active']]: isActive });

  const getIconLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(style.iconLink, { [style['iconLink--active']]: isActive });

  const getMobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(style.mobileMenu__link, {
      [style['mobileMenu__link--active']]: isActive,
    });

  const getMobileTabClass = ({ isActive }: { isActive: boolean }) =>
    cn(style.mobileMenu__tab, {
      [style['mobileMenu__tab--active']]: isActive,
    });

  const { favorites } = useFavorites();
  const favoritesCount = favorites.length;
  const { totalQuantity } = useCart();
  const { pathname } = useLocation();

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 641px)');

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <>
      <header className={style.header}>
        <Link to="/" className={style.logo}>
          <img
            src="./img/Logo.svg"
            alt="Nice Gadgets"
            className={style.logo__img}
          />
        </Link>

        <nav className={style.nav}>
          <ul className={style.nav__list}>
            {NAV_ITEMS.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={getNavLinkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={style.actions}>
          <NavLink
            to="/favorites"
            className={getIconLinkClass}
            aria-label="Favorites"
          >
            <div className={style.iconLink__wrapper}>
              <img
                src="./img/Favorites(Empty).png"
                alt="Favorites"
                className={style.iconLink__img}
              />
              {favoritesCount > 0 && (
                <span className={style.iconLink__badge}>
                  {favoritesCount > 99 ? '99+' : favoritesCount}
                </span>
              )}
            </div>
          </NavLink>
          <NavLink to="/cart" className={getIconLinkClass} aria-label="Cart">
            <div className={style.iconLink__wrapper}>
              <img
                src="./img/Cart(Empty).png"
                alt="Cart"
                className={style.iconLink__img}
              />
              {totalQuantity > 0 && (
                <span className={style.iconLink__badge}>
                  {totalQuantity > 99 ? '99+' : totalQuantity}
                </span>
              )}
            </div>
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(prev => !prev)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className={style.burgerButton}
        >
          <img
            src={isMenuOpen ? './img/Close.png' : './img/Menu.png'}
            alt=""
            className={style.burgerButton__img}
          />
        </button>
      </header>

      {isMenuOpen && (
        <aside id="mobile-menu" className={style.mobileMenu}>
          <nav className={style.mobileMenu__nav} aria-label="Main menu">
            <ul className={style.mobileMenu__list}>
              {NAV_ITEMS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={getMobileLinkClass}
                    onClick={closeMenu}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={style.mobileMenu__tabs}>
            <NavLink
              to="/favorites"
              className={getMobileTabClass}
              aria-label="Favorites"
              onClick={closeMenu}
            >
              <div className={style.iconLink__wrapper}>
                <img
                  src="./img/Favorites(Empty).png"
                  alt=""
                  className={style.iconLink__img}
                />
                {favoritesCount > 0 && (
                  <span className={style.iconLink__badge}>
                    {formatCount(favoritesCount)}
                  </span>
                )}
              </div>
            </NavLink>

            <NavLink
              to="/cart"
              className={getMobileTabClass}
              aria-label="Cart"
              onClick={closeMenu}
            >
              <div className={style.iconLink__wrapper}>
                <img
                  src="./img/Cart(Empty).png"
                  alt=""
                  className={style.iconLink__img}
                />
                {totalQuantity > 0 && (
                  <span className={style.iconLink__badge}>
                    {formatCount(totalQuantity)}
                  </span>
                )}
              </div>
            </NavLink>
          </div>
        </aside>
      )}
    </>
  );
};
