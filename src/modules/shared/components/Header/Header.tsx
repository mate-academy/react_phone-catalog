import { Link } from 'react-router-dom';
import styles from './Header.module.scss';
import { Nav } from '../Nav';
import { useState } from 'react';
import classNames from 'classnames';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    if (isMenuOpen) {
      document.body.style.overflow = 'visible';

      setIsMenuOpen(false);
    } else {
      setIsMenuOpen(true);

      document.body.style.overflow = 'hidden';
    }
  };

  return (
    <header className={styles.container}>
      <Link to="/" className={styles.logo_link}>
        <img
          src={isMenuOpen ? './img/logo-modal.png' : './img/logo.png'}
          alt="Logo"
          className={styles.logo}
        />
      </Link>

      <Nav isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <button className={styles.button_menu} onClick={toggleMenu}>
        <div
          className={classNames(styles.icon_menu, {
            [styles.icon_menu_close]: isMenuOpen,
          })}
        ></div>
      </button>
    </header>
  );
};
