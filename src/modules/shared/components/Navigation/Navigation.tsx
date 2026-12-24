import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navigation.module.scss';
import niceGadgetsLogo from '@/images/Logo.svg';
import menuIcon from '@/icons/Menu.svg';
import closeIcon from '@/icons/Close.svg';
import cartIcon from '@/icons/Cart.svg';
import favouritesIcon from '@/icons/Favourites.svg';
import { useStore } from '@/modules/shared/context/StoreContext';

const getNavLinkClass =
  (baseClass: string) =>
  ({ isActive }: { isActive: boolean }) =>
    `${baseClass} ${isActive ? styles.active : ''}`.trim();

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { favouriteIds, cartQuantities } = useStore();

  const favouritesCount = favouriteIds.size;
  const cartCount = Object.values(cartQuantities).reduce(
    (sum, qty) => sum + qty,
    0,
  );

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className={styles.header}>
        <NavLink to="/" end className={styles.header__logo} onClick={closeMenu}>
          <img
            src={niceGadgetsLogo}
            alt="Nice Gadgets"
            className={styles['header__logo-img']}
          />
        </NavLink>

        <nav className={styles.header__menu}>
          <ul>
            <li>
              <NavLink
                to="/"
                end
                className={getNavLinkClass(styles['header__menu-link'])}
              >
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/phones"
                className={getNavLinkClass(styles['header__menu-link'])}
              >
                PHONES
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/tablets"
                className={getNavLinkClass(styles['header__menu-link'])}
              >
                TABLETS
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/accessories"
                className={getNavLinkClass(styles['header__menu-link'])}
              >
                ACCESSORIES
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className={styles.header__buttons}>
          <NavLink
            to="/favourites"
            aria-label="Favourites"
            className={getNavLinkClass(
              `${styles['header__buttons-icon']} ${styles['header__buttons-icon--favourites']}`,
            )}
          >
            <span className={styles.iconWrapper}>
              <img src={favouritesIcon} alt="Favourites icon" />
              {favouritesCount > 0 && (
                <span className={styles.badge}>{favouritesCount}</span>
              )}
            </span>
          </NavLink>

          <NavLink
            to="/cart"
            aria-label="Cart"
            className={getNavLinkClass(
              `${styles['header__buttons-icon']} ${styles['header__buttons-icon--cart']}`,
            )}
          >
            <span className={styles.iconWrapper}>
              <img src={cartIcon} alt="Cart icon" />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </span>
          </NavLink>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Menu'}
            className={`${styles['header__buttons-icon']} ${styles['header__buttons-icon--menu']}`}
            onClick={() => setIsMenuOpen(prev => !prev)}
          >
            <img
              src={isMenuOpen ? closeIcon : menuIcon}
              alt={isMenuOpen ? 'Close menu icon' : 'Menu icon'}
            />
          </button>
        </div>
      </header>

      <aside
        className={`${styles['mobile-menu']} ${isMenuOpen ? styles['mobile-menu--open'] : ''}`}
      >
        <nav className={styles['mobile-menu__nav']}>
          <ul className={styles['mobile-menu__list']}>
            <li>
              <NavLink
                to="/"
                end
                className={getNavLinkClass(styles['mobile-menu__link'])}
                onClick={closeMenu}
              >
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/phones"
                className={getNavLinkClass(styles['mobile-menu__link'])}
                onClick={closeMenu}
              >
                PHONES
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/tablets"
                className={getNavLinkClass(styles['mobile-menu__link'])}
                onClick={closeMenu}
              >
                TABLETS
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/accessories"
                className={getNavLinkClass(styles['mobile-menu__link'])}
                onClick={closeMenu}
              >
                ACCESSORIES
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className={styles['mobile-menu__bottom']}>
          <NavLink
            to="/favourites"
            aria-label="Favourites"
            className={({ isActive }) =>
              `btn ${styles['mobile-menu__action']} ${isActive ? `btn--selected ${styles.active}` : ''}`
            }
            onClick={closeMenu}
          >
            <span className={styles.iconWrapper}>
              <img src={favouritesIcon} alt="Favourites icon" />
              {favouritesCount > 0 && (
                <span className={styles.badge}>{favouritesCount}</span>
              )}
            </span>
          </NavLink>

          <NavLink
            to="/cart"
            aria-label="Cart"
            className={({ isActive }) =>
              `btn ${styles['mobile-menu__action']} ${isActive ? `btn--selected ${styles.active}` : ''}`
            }
            onClick={closeMenu}
          >
            <span className={styles.iconWrapper}>
              <img src={cartIcon} alt="Cart icon" />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </span>
          </NavLink>
        </div>
      </aside>
    </>
  );
};
