import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import logo from './imgHeader/logoClikc.png';
import heartIcon from './imgHeader/serdce.svg';
import cartIcon from './imgHeader/corzina.svg';

import { useFavourites } from '../../context/FavouritesContext';

import './Header.scss';

type Props = {
  cartCount: number;
};

export const Header = ({ cartCount }: Props) => {
  const { favourites } = useFavourites();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const favouritesCount = favourites.length;

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header__container">
        {/* LOGO */}

        <div className="header__title">
          <span className="header__top">
            NICE
            <img src={logo} alt="" />
          </span>

          <span className="header__bottom">GADGETS</span>
        </div>

        {/* DESKTOP AND TABLET NAVIGATION */}

        <nav className="header__nav">
          <ul className="header__list">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? 'header__nav-active' : ''
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/phones"
                className={({ isActive }) =>
                  isActive ? 'header__nav-active' : ''
                }
              >
                Phones
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/tablets"
                className={({ isActive }) =>
                  isActive ? 'header__nav-active' : ''
                }
              >
                Tablets
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/accessories"
                className={({ isActive }) =>
                  isActive ? 'header__nav-active' : ''
                }
              >
                Accessories
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* DESKTOP AND TABLET ACTIONS */}

        <div className="header__actions">
          <ul className="header__actions-list">
            <li className="header__action">
              <NavLink
                to="/favourites"
                className={({ isActive }) =>
                  isActive
                    ? 'header__action-link header__action-link--active'
                    : 'header__action-link'
                }
                aria-label={`Favourites, ${favouritesCount} items`}
              >
                <img src={heartIcon} alt="" />

                {favouritesCount > 0 && (
                  <span className="header__cart-count">{favouritesCount}</span>
                )}
              </NavLink>
            </li>

            <li className="header__action">
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive
                    ? 'header__action-link header__action-link--active'
                    : 'header__action-link'
                }
                aria-label={`Cart, ${cartCount} items`}
              >
                <img src={cartIcon} alt="" />

                {cartCount > 0 && (
                  <span className="header__cart-count">{cartCount}</span>
                )}
              </NavLink>
            </li>
          </ul>
        </div>

        {/* MOBILE BURGER BUTTON */}

        <button
          className={
            isMenuOpen
              ? 'header__burger header__burger--open'
              : 'header__burger'
          }
          type="button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="header-mobile-menu"
          onClick={() => setIsMenuOpen(open => !open)}
        >
          <span className="header__burger-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* MOBILE MENU */}

      <nav
        id="header-mobile-menu"
        className={
          isMenuOpen
            ? 'header__mobile-menu header__mobile-menu--open'
            : 'header__mobile-menu'
        }
        aria-label="Mobile navigation"
      >
        <ul className="header__mobile-list">
          <li>
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? 'header__mobile-link header__mobile-link--active'
                  : 'header__mobile-link'
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/phones"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? 'header__mobile-link header__mobile-link--active'
                  : 'header__mobile-link'
              }
            >
              Phones
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/tablets"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? 'header__mobile-link header__mobile-link--active'
                  : 'header__mobile-link'
              }
            >
              Tablets
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/accessories"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? 'header__mobile-link header__mobile-link--active'
                  : 'header__mobile-link'
              }
            >
              Accessories
            </NavLink>
          </li>
        </ul>

        {/* MOBILE BOTTOM ACTIONS */}

        <div className="header__mobile-actions">
          <NavLink
            to="/favourites"
            onClick={closeMenu}
            className="header__mobile-action"
            aria-label={`Favourites, ${favouritesCount} items`}
          >
            <img src={heartIcon} alt="" />

            {favouritesCount > 0 && (
              <span className="header__cart-count">{favouritesCount}</span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            onClick={closeMenu}
            className="header__mobile-action"
            aria-label={`Cart, ${cartCount} items`}
          >
            <img src={cartIcon} alt="" />

            {cartCount > 0 && (
              <span className="header__cart-count">{cartCount}</span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  );
};
