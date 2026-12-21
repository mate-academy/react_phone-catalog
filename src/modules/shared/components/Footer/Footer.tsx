import { NavLink } from 'react-router-dom';
import styles from './Footer.module.scss';
import { useState } from 'react';
import logoIcon from '../../images/Logo.png';

const navItems = [
  { to: '/github', label: 'Github' },
  { to: '/contacts', label: 'Contacts' },
  { to: '/rights', label: 'Rights' },
];

export const Footer = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <footer className={styles.footer}>
      <NavLink
        className={styles.footer__logo}
        to="/"
        aria-label="Nice Gadgets home"
        onClick={closeMenu}
      >
        <img
          className={styles['footer__logo-image']}
          src={logoIcon}
          alt="Nice Gadgets"
        />
      </NavLink>

      <nav
        className={`${styles.footer__nav}${isMenuOpen ? ` ${styles['footer__nav--open']}` : ''}`}
        aria-label="Footer navigation"
      >
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            className={({ isActive }) =>
              `${styles['footer__nav-link']}${isActive ? ` ${styles['footer__nav-link--active']}` : ''}`
            }
            to={to}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </footer>
  );
};
