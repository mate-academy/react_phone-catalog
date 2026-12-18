import './Header.scss';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';

export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.5 3.5C12.2 2.2 10.1 2.2
      8.8 3.5L8 4.3L7.2 3.5C5.9 2.2
      3.8 2.2 2.5 3.5C1.2 4.8 1.2 6.9
      2.5 8.2L8 13.5L13.5 8.2C14.8 6.9 14.8 4.8 13.5
      3.5Z"
      fill={filled ? '#EB5757' : 'none'}
      stroke={filled ? '#EB5757' : 'currentColor'}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShoppingBagIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.46683 0.933323C3.59273 0.765453 3.79032
      0.666656 4.00016 0.666656H12.0002C12.21 0.666656
      12.4076 0.765453 12.5335 0.933323L14.5335 3.59999C14.62
      3.71539 14.6668 3.85574 14.6668 3.99999V13.3333C14.6668
      13.8638 14.4561 14.3725 14.081 14.7475C13.706 15.1226
      13.1973 15.3333 12.6668 15.3333H3.3335C2.80306 15.3333
      2.29436 15.1226 1.91928 14.7475C1.54421 14.3726 1.3335
      13.8638 1.3335 13.3333V3.99999C1.3335 3.85574 1.38028
      3.71539 1.46683 3.59999L3.46683 0.933323ZM4.3335
      1.99999L2.66683 4.22221V13.3333C2.66683 13.5101 2.73707
      13.6797 2.86209 13.8047C2.98712 13.9298 3.15669 14
      3.3335 14H12.6668C12.8436 14 13.0132 13.9298 13.1382
      13.8047C13.2633 13.6797 13.3335 13.5101 13.3335
      13.3333V4.22221L11.6668 1.99999H4.3335Z"
      fill="#313237"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    <path
      d="M1.3335 4.00001C1.3335 3.63182 1.63197 3.33334 2.00016
      3.33334H14.0002C14.3684 3.33334 14.6668 3.63182 14.6668
      4.00001C14.6668 4.3682 14.3684 4.66668 14.0002 4.66668H2.00016C1.63197
      4.66668 1.3335 4.3682 1.3335 4.00001Z"
      fill="#313237"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    <path
      d="M5.33268 6C5.70087 6 5.99935 6.29848 5.99935
      6.66667C5.99935 7.1971 6.21006 7.70581 6.58514
      8.08088C6.96021 8.45595 7.46892 8.66667 7.99935
      8.66667C8.52978 8.66667 9.03849 8.45595 9.41356
      8.08088C9.78863 7.70595 9.99935 7.1971 9.99935
      6.66667C9.99935 6.29848 10.2978 6 10.666 6C11.0342
      6 11.3327 6.29848 11.3327 6.66667C11.3327 7.55072
      10.9815 8.39857 10.3564 9.02369C9.73125 9.64881
      8.8834 10 7.99935 10C7.11529 10 6.26745 9.64857
      5.64233 9.02345C5.0172 8.39848 4.66602 7.55072
      4.66602 6.66667C4.66602 6.29848 4.96449 6 5.33268 6Z"
      fill="#313237"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

const HomeIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.59038 0.807088C7.83112 0.619846 8.16823
      0.619846 8.40897 0.807088L14.409 5.47375C14.5714
      5.60006 14.6663 5.79426 14.6663 5.99999V13.3333C14.6663
      13.8638 14.4556 14.3725 14.0806 14.7475C13.7055 15.1226
      13.1968 15.3333 12.6663 15.3333H3.33301C2.80257 15.3333
      2.29387 15.1226 1.91879 14.7475C1.54372 14.3726 1.33301
      13.8638 1.33301 13.3333V5.99999C1.33301 5.79426 1.42799
      5.60006 1.59038 5.47375L7.59038 0.807088ZM2.66634
      6.32605V13.3333C2.66634 13.5101 2.73658 13.6797 2.8616
      13.8047C2.98663 13.9298 3.1562 14 3.33301 14H12.6663C12.8432
      14 13.0127 13.9298 13.1377 13.8047C13.2628 13.6797 13.333
      13.5101 13.333 13.3333V6.32605L7.99967 2.1779L2.66634 6.32605Z"
      fill="#313237"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    <path
      d="M5.33301 8.00001C5.33301 7.63182 5.63148 7.33334
      5.99967 7.33334H9.99967C10.3679 7.33334 10.6663
      7.63182 10.6663 8.00001V14.6667C10.6663 15.0349
      10.3679 15.3333 9.99967 15.3333C9.63148 15.3333
      9.33301 15.0349 9.33301 14.6667V8.66668H6.66634V14.6667C6.66634
      15.0349 6.36786 15.3333 5.99967 15.3333C5.63148
      15.3333 5.33301 15.0349 5.33301 14.6667V8.00001Z"
      fill="#313237"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

const MenuIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {isOpen ? (
      <path
        d="M3 3L13 13M13 3L3 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ) : (
      <path
        d="M2 4H14M2 8H14M2 12H14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    )}
  </svg>
);

export { HomeIcon };

export const Header = () => {
  const { cart, favorites } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`header ${isMenuOpen ? 'menu-open' : ''}`}>
      <div className="header-inner">
        <NavLink
          to="/"
          className="logo"
          aria-label="NICE GADGETS home"
          onClick={closeMenu}
        >
          <img
            src="/img/logo.svg"
            alt="NICE👌 GADGETS"
            className="brand-logo"
          />
        </NavLink>

        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/phones">Phones</NavLink>
          <NavLink to="/tablets">Tablets</NavLink>
          <NavLink to="/accessories">Accessories</NavLink>
        </nav>

        <div className="header-actions desktop-actions">
          <NavLink
            to="/favorites"
            aria-label={`Favorites, ${favorites.length} items`}
          >
            <HeartIcon />
            {favorites.length > 0 && <i>{favorites.length}</i>}
          </NavLink>

          <NavLink to="/cart" aria-label={`Cart, ${cartCount} items`}>
            <ShoppingBagIcon />
            {cartCount > 0 && <i>{cartCount}</i>}
          </NavLink>
        </div>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(current => !current)}
        >
          <MenuIcon isOpen={isMenuOpen} />
        </button>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="mobile-menu-nav" aria-label="Mobile navigation">
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/phones" onClick={closeMenu}>
              Phones
            </NavLink>
            <NavLink to="/tablets" onClick={closeMenu}>
              Tablets
            </NavLink>
            <NavLink to="/accessories" onClick={closeMenu}>
              Accessories
            </NavLink>
          </nav>

          <div className="mobile-menu-actions">
            <NavLink
              to="/favorites"
              aria-label={`Favorites, ${favorites.length} items`}
              onClick={closeMenu}
            >
              <HeartIcon />
              {favorites.length > 0 && <i>{favorites.length}</i>}
            </NavLink>

            <NavLink
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
              onClick={closeMenu}
            >
              <ShoppingBagIcon />
              {cartCount > 0 && <i>{cartCount}</i>}
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
