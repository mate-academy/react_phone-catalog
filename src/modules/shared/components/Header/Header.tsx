import classNames from 'classnames';
import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './Header.module.scss';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HeaderActions } from '../HeaderActions';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={classNames(styles.header, {
          [styles['header--menu-open']]: isMenuOpen,
        })}
      >
        <div className={styles.header__container}>
          <div className={styles.header__start}>
            <NavLink to="/" className={styles.header__logo} onClick={closeMenu}>
              <img src={getAssetUrl('img/logo.png')} alt="" />
            </NavLink>
            <nav className={styles.header__nav}>
              <NavLink to="/" className={styles.header__link}>
                home
              </NavLink>
              <NavLink to="/phones" className={styles.header__link}>
                phones
              </NavLink>
              <NavLink to="/tablets" className={styles.header__link}>
                tablets
              </NavLink>
              <NavLink to="/accessories" className={styles.header__link}>
                accessories
              </NavLink>
            </nav>
          </div>
          <div className={styles.header__end}>
            <HeaderActions />
          </div>
          <button
            type="button"
            className={styles.header__burger}
            onClick={() => setIsMenuOpen(open => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        <div className={styles['header__mobile-menu']} id="header-mobile-menu">
          <nav className={styles['header__mobile-nav']}>
            <NavLink
              to="/"
              className={styles['header__mobile-link']}
              onClick={closeMenu}
            >
              home
            </NavLink>
            <NavLink
              to="/phones"
              className={styles['header__mobile-link']}
              onClick={closeMenu}
            >
              phones
            </NavLink>
            <NavLink
              to="/tablets"
              className={styles['header__mobile-link']}
              onClick={closeMenu}
            >
              tablets
            </NavLink>
            <NavLink
              to="/accessories"
              className={styles['header__mobile-link']}
              onClick={closeMenu}
            >
              accessories
            </NavLink>
          </nav>

          <div className={styles['header__mobile-bottom']}>
            <HeaderActions onNavigate={closeMenu} />
          </div>
        </div>
      </header>
      <div className={styles.header__spacing} />
    </>
  );
}
