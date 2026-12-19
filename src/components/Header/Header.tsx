import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import classNames from 'classnames';
import { Logo } from '../Logo';
import { BagIcon, CloseIcon, HeartIcon, MenuIcon } from '../Icons';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './Header.module.scss';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/phones', label: 'Phones' },
  { to: '/tablets', label: 'Tablets' },
  { to: '/accessories', label: 'Accessories' },
];

const Counter = ({ value }: { value: number }) =>
  value > 0 ? <span className={styles.counter}>{value}</span> : null;

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { favorites } = useFavorites();
  const { totalQuantity } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);

    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    classNames(styles.link, { [styles.active]: isActive });

  const iconClass = ({ isActive }: { isActive: boolean }) =>
    classNames(styles.iconLink, { [styles.active]: isActive });

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <div className={styles.logo}>
          <Logo />
        </div>

        <nav className={styles.nav} aria-label="Main">
          {NAV.map(item => (
            <NavLink key={item.to} to={item.to} end className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.icons}>
          <NavLink
            to="/favorites"
            className={iconClass}
            aria-label="Favourites"
          >
            <HeartIcon />
            <Counter value={favorites.length} />
          </NavLink>

          <NavLink to="/cart" className={iconClass} aria-label="Cart">
            <BagIcon />
            <Counter value={totalQuantity} />
          </NavLink>
        </div>

        <button
          type="button"
          className={styles.burger}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.menu}>
          <nav className={styles.menuNav} aria-label="Mobile">
            {NAV.map(item => (
              <NavLink key={item.to} to={item.to} end className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.menuBottom}>
            <NavLink
              to="/favorites"
              className={iconClass}
              aria-label="Favourites"
            >
              <HeartIcon />
              <Counter value={favorites.length} />
            </NavLink>

            <NavLink to="/cart" className={iconClass} aria-label="Cart">
              <BagIcon />
              <Counter value={totalQuantity} />
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
