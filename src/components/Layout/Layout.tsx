import classNames from 'classnames';
import React from 'react';
import { Link, Outlet, useLocation, useMatch } from 'react-router-dom';
import { Header } from '../Header';
import { publicAsset } from '../../publicAsset';
import styles from './Layout.module.scss';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isCart = Boolean(useMatch('/cart'));

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div id="top" />
      <Header />

      <main
        className={isHome ? `${styles.main} ${styles.homeMain}` : styles.main}
      >
        <Outlet />
      </main>

      <footer
        className={classNames(styles.footer, {
          [styles.homeFooter]: isHome,
          [styles.cartFooter]: isCart,
        })}
      >
        <div className={`container ${styles.footerInner}`}>
          <Link className={styles.logo} to="/" aria-label="Nice Gadgets home">
            <picture className={styles.logoMark}>
              {isCart && (
                <source
                  media="(min-width: 1200px)"
                  srcSet={publicAsset('img/icons/logo-mobile.svg')}
                />
              )}
              <img
                className={styles.logoImg}
                src={publicAsset('img/icons/logo.svg')}
                alt="Nice Gadgets"
              />
            </picture>
          </Link>

          <nav className={styles.footerNav} aria-label="Footer navigation">
            <a
              className={styles.footerLink}
              href="https://github.com/viktoriyaRi/react_phone-catalog"
              target="_blank"
              rel="noreferrer"
            >
              Github
            </a>
            <a className={styles.footerLink} href="#contacts">
              Contacts
            </a>
            <a className={styles.footerLink} href="#rights">
              Rights
            </a>
          </nav>

          <div className={styles.footerRight}>
            <span className={styles.backToTopLabel}>Back to top</span>

            <button
              className={styles.backToTopBtn}
              type="button"
              aria-label="Back to top"
              onClick={handleBackToTop}
            >
              <span className={styles.backToTopIcon} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
