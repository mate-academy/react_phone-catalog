import './Header.scss';
import { useState } from 'react';
import { FaRegHeart } from 'react-icons/fa6';
import { LuShoppingBag } from 'react-icons/lu';
import { NavLink } from 'react-router-dom';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className={`header${isMenuOpen ? ' header--menu-open' : ''}`}>
        <div className="header__container">
          <div className="header__start">
            <NavLink to="/" className="header__logo" onClick={closeMenu}>
              <img src="/img/logo.png" alt="" />
            </NavLink>
            <nav className="header__nav">
              <NavLink to="/" className="header__link">
                home
              </NavLink>
              <NavLink to="/phones" className="header__link">
                phones
              </NavLink>
              <NavLink to="/tablets" className="header__link">
                tablets
              </NavLink>
              <NavLink to="/accessories" className="header__link">
                accessories
              </NavLink>
            </nav>
          </div>
          <div className="header__end">
            <button className="header__button">
              <FaRegHeart />
            </button>
            <button className="header__button">
              <LuShoppingBag />
            </button>
          </div>
          <button
            type="button"
            className="header__burger"
            onClick={() => setIsMenuOpen(open => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        <div className="header__mobile-menu" id="header-mobile-menu">
          <nav className="header__mobile-nav">
            <NavLink to="/" className="header__mobile-link" onClick={closeMenu}>
              home
            </NavLink>
            <NavLink
              to="/phones"
              className="header__mobile-link"
              onClick={closeMenu}
            >
              phones
            </NavLink>
            <NavLink
              to="/tablets"
              className="header__mobile-link"
              onClick={closeMenu}
            >
              tablets
            </NavLink>
            <NavLink
              to="/accessories"
              className="header__mobile-link"
              onClick={closeMenu}
            >
              accessories
            </NavLink>
          </nav>

          <div className="header__mobile-bottom">
            <button className="header__button">
              <FaRegHeart />
            </button>

            <button className="header__button">
              <LuShoppingBag />
            </button>
          </div>
        </div>
      </header>
      <div className="header__spacing" />
    </>
  );
}
