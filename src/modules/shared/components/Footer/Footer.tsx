import { NavLink } from 'react-router-dom';
import styles from './Footer.module.scss';
import logoIcon from '../../images/Logo.png';

const navItems = [
  {
    href: 'https://github.com/Maksyttaaa/react_phone-catalog',
    label: 'GitHub',
  },
  {
    href: 'https://github.com/Maksyttaaa/react_phone-catalog',
    label: 'Contacts',
  },
  {
    href: 'https://github.com/Maksyttaaa/react_phone-catalog',
    label: 'Rights',
  },
];

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <NavLink
        className={styles.footer__logo}
        to="/"
        aria-label="Nice Gadgets home"
      >
        <img
          className={styles['footer__logo-image']}
          src={logoIcon}
          alt="Nice Gadgets"
        />
      </NavLink>

      <nav className={styles.footer__nav} aria-label="Footer navigation">
        {navItems.map(({ href, label }) => (
          <a
            key={label}
            className={styles['footer__nav-link']}
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            {label}
          </a>
        ))}
      </nav>

      <button
        className={styles.footer__button}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Back to top
        <span className={styles['footer__button-frame']}>
          <span className={styles['footer__button-icon']} />
        </span>
      </button>
    </footer>
  );
};
