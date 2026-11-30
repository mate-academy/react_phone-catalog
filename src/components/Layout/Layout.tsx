import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Header } from '../Header';
import { publicAsset } from '../../publicAsset';
import styles from './Layout.module.scss';

export const Layout: React.FC = () => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div id="top" />
      <Header />

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <Link className={styles.logo} to="/" aria-label="Nice Gadgets home">
            <span className={styles.logoMark}>
              <img
                className={styles.logoImg}
                src={publicAsset('img/icons/logo.svg')}
                alt="Nice Gadgets"
              />
            </span>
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
