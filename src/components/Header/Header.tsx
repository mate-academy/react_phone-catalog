import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { getProducts } from '../../api/products';
import type { Category } from '../../types/Product';
import { publicAsset } from '../../publicAsset';
import styles from './Header.module.scss';

const getNavLinkClass = (isActive: boolean) => {
  return isActive
    ? `${styles.navLink} ${styles.navLinkActive}`
    : styles.navLink;
};

const getMobileNavLinkClass = (isActive: boolean, hideActiveState: boolean) => {
  if (hideActiveState) {
    return styles.navLink;
  }

  return getNavLinkClass(isActive);
};

const getIconLinkClass = (isActive: boolean) => {
  return isActive
    ? `${styles.iconButton} ${styles.iconButtonActive}`
    : styles.iconButton;
};

export const Header: React.FC = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentProductCategory, setCurrentProductCategory] =
    useState<Category | null>(null);
  const [searchValue, setSearchValue] = useState(
    searchParams.get('query') || '',
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isBottomTabRoute =
    location.pathname === '/favorites' ||
    location.pathname === '/favourites' ||
    location.pathname === '/cart';

  const isCatalogRoute = useMemo(
    () =>
      location.pathname === '/phones' ||
      location.pathname === '/tablets' ||
      location.pathname === '/accessories',
    [location.pathname],
  );

  useEffect(() => {
    setSearchValue(searchParams.get('query') || '');
  }, [searchParams, location.pathname]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    const originalBodyBackground = document.body.style.background;
    const originalHtmlBackground = document.documentElement.style.background;
    const rootElement = document.getElementById('root');
    const originalRootVisibility = rootElement?.style.visibility || '';

    document.body.style.overflow = 'hidden';
    document.body.style.background = 'var(--color-white)';
    document.documentElement.style.background = 'var(--color-white)';

    if (rootElement) {
      rootElement.style.visibility = 'hidden';
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.background = originalBodyBackground;
      document.documentElement.style.background = originalHtmlBackground;

      if (rootElement) {
        rootElement.style.visibility = originalRootVisibility;
      }
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isCatalogRoute) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      const next = new URLSearchParams(searchParams);
      const trimmed = searchValue.trim();

      if (trimmed) {
        next.set('query', trimmed);
      } else {
        next.delete('query');
      }

      next.delete('page');

      if (next.toString() !== searchParams.toString()) {
        setSearchParams(next, { replace: true });
      }
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [isCatalogRoute, searchParams, searchValue, setSearchParams]);

  useEffect(() => {
    if (!location.pathname.startsWith('/product/')) {
      setCurrentProductCategory(null);

      return undefined;
    }

    let isMounted = true;
    const productId = decodeURIComponent(
      location.pathname.replace('/product/', ''),
    );

    getProducts()
      .then(products => {
        if (!isMounted) {
          return;
        }

        const currentProduct =
          products.find(product => product.itemId === productId) || null;

        setCurrentProductCategory(currentProduct?.category || null);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setCurrentProductCategory(null);
      });

    return () => {
      isMounted = false;
    };
  }, [location.pathname]);

  const isNavItemActive = (categoryPath: string, isActive: boolean) => {
    if (isActive) {
      return true;
    }

    if (!location.pathname.startsWith('/product/')) {
      return false;
    }

    return currentProductCategory === categoryPath.slice(1);
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(current => !current);
  };

  const mobileMenu = isMenuOpen ? (
    <div className={`${styles.mobileMenu} ${styles.mobileMenuOpen}`}>
      <div className={styles.mobileMenuHeader}>
        <Link
          to="/"
          className={styles.mobileMenuLogo}
          aria-label="Nice Gadgets home"
        >
          <span className={styles.mobileMenuLogoMark}>
            <img
              className={styles.mobileMenuLogoImg}
              src={publicAsset('img/icons/logo.svg')}
              alt="Nice Gadgets"
            />
          </span>
        </Link>

        <button
          className={styles.mobileMenuClose}
          type="button"
          aria-label="Close menu"
          onClick={handleMenuToggle}
        >
          <span className={styles.closeIcon} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <nav className={styles.mobileNav} aria-label="Mobile navigation">
        <NavLink
          to="/"
          className={({ isActive }) =>
            getMobileNavLinkClass(isActive, isBottomTabRoute)
          }
          end
        >
          HOME
        </NavLink>

        <NavLink
          to="/phones"
          className={({ isActive }) =>
            getMobileNavLinkClass(
              isNavItemActive('/phones', isActive),
              isBottomTabRoute,
            )
          }
        >
          PHONES
        </NavLink>

        <NavLink
          to="/tablets"
          className={({ isActive }) =>
            getMobileNavLinkClass(
              isNavItemActive('/tablets', isActive),
              isBottomTabRoute,
            )
          }
        >
          TABLETS
        </NavLink>

        <NavLink
          to="/accessories"
          className={({ isActive }) =>
            getMobileNavLinkClass(
              isNavItemActive('/accessories', isActive),
              isBottomTabRoute,
            )
          }
        >
          ACCESSORIES
        </NavLink>
      </nav>

      <div className={styles.mobileActions} aria-label="Mobile header actions">
        <NavLink
          to="/favorites"
          className={({ isActive }) => getIconLinkClass(isActive)}
          aria-label="Favourites"
        >
          <span className={styles.mobileActionIcon} aria-hidden="true">
            <img
              className={styles.mobileActionPng}
              src={publicAsset('img/icons/heart.png')}
              alt=""
            />
          </span>
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => getIconLinkClass(isActive)}
          aria-label="Cart"
        >
          <span className={styles.mobileActionIcon} aria-hidden="true">
            <img
              className={styles.mobileActionPng}
              src={publicAsset('img/icons/cart.png')}
              alt=""
            />
          </span>
        </NavLink>
      </div>
    </div>
  ) : null;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo} aria-label="Nice Gadgets home">
            <span className={styles.logoMark}>
              <img
                className={styles.logoImg}
                src={publicAsset('img/icons/logo.svg')}
                alt="Nice Gadgets"
              />
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            <NavLink
              to="/"
              className={({ isActive }) => getNavLinkClass(isActive)}
              end
            >
              HOME
            </NavLink>

            <NavLink
              to="/phones"
              className={({ isActive }) =>
                getNavLinkClass(isNavItemActive('/phones', isActive))
              }
            >
              PHONES
            </NavLink>

            <NavLink
              to="/tablets"
              className={({ isActive }) =>
                getNavLinkClass(isNavItemActive('/tablets', isActive))
              }
            >
              TABLETS
            </NavLink>

            <NavLink
              to="/accessories"
              className={({ isActive }) =>
                getNavLinkClass(isNavItemActive('/accessories', isActive))
              }
            >
              ACCESSORIES
            </NavLink>
          </nav>

          <button
            className={styles.menuToggle}
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={handleMenuToggle}
          >
            <span className={styles.burgerIcon} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          {isCatalogRoute && (
            <label className={styles.search} aria-label="Search products">
              <input
                className={styles.searchInput}
                type="search"
                placeholder="Search..."
                value={searchValue}
                onChange={event => setSearchValue(event.target.value)}
              />
            </label>
          )}

          <div className={styles.actions} aria-label="Header actions">
            <NavLink
              to="/favorites"
              className={({ isActive }) => getIconLinkClass(isActive)}
              aria-label="Favourites"
            >
              <span className={styles.mobileActionIcon} aria-hidden="true">
                <img
                  className={styles.mobileActionPng}
                  src={publicAsset('img/icons/heart.png')}
                  alt=""
                />
              </span>
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) => getIconLinkClass(isActive)}
              aria-label="Cart"
            >
              <span className={styles.mobileActionIcon} aria-hidden="true">
                <img
                  className={styles.mobileActionPng}
                  src={publicAsset('img/icons/cart.png')}
                  alt=""
                />
              </span>
            </NavLink>
          </div>
        </div>
      </header>

      {typeof document !== 'undefined' &&
        createPortal(mobileMenu, document.body)}
    </>
  );
};
