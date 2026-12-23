import { NavLink } from 'react-router-dom';
import styles from './Footer.module.scss';
import niceGadgetsLogo from '@/images/Logo.svg';
import arrowUpIcon from '@/icons/Arrow_Up.svg';

export const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <NavLink to="/" end className={styles.footer__logo}>
        <img
          src={niceGadgetsLogo}
          alt="Nice Gadgets"
          className={styles['footer__logo-img']}
        />
      </NavLink>

      <nav className={styles.footer__menu}>
        <ul>
          <li>
            <NavLink
              to="https://github.com/StasParubets"
              end
              className={styles['footer__menu-link']}
            >
              GITHUB
            </NavLink>
          </li>
          <li>
            <NavLink to="/contacts" className={styles['footer__menu-link']}>
              CONTACTS
            </NavLink>
          </li>
          <li>
            <NavLink to="/rights" className={styles['footer__menu-link']}>
              RIGHTS
            </NavLink>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        className={styles['footer__top-btn']}
        onClick={handleScrollToTop}
      >
        <span className={styles['footer__top-text']}>Back to top</span>
        <span
          className={`btn ${styles['footer__top-icon']}`}
          aria-hidden="true"
        >
          <img src={arrowUpIcon} alt="" />
        </span>
      </button>
    </footer>
  );
};
