import { NavLink } from 'react-router-dom';

import logo from './imgHeader/logoClikc.png';
import heartIcon from './imgHeader/serdce.svg';
import cartIcon from './imgHeader/corzina.svg';

import './Header.scss';

type Props = {
  cartCount: number;
};

export const Header = ({ cartCount }: Props) => (
  <header className="header">
    <div className="header__container">
      <h1 className="header__title">
        <span className="header__top">
          NICE
          <img src={logo} alt="" />
        </span>

        <span className="header__bottom">GADGETS</span>
      </h1>

      <nav className="header__nav">
        <ul className="header__list">
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/phones">Phones</NavLink>
          </li>
          <li>
            <NavLink to="/tablets">Tablets</NavLink>
          </li>
          <li>
            <NavLink to="/accessories">Accessories</NavLink>
          </li>
        </ul>
      </nav>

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
              aria-label="Favourites"
            >
              <img src={heartIcon} alt="" />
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
    </div>
  </header>
);
