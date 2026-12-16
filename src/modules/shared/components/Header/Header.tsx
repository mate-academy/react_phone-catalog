import { useMatchMedia } from '@shared/hooks/useMatchMedia';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { Container } from '../Container';
import { HeaderActions } from './HeaderActions';
import { MenuOverlay } from './MenuOverlay';
import { NavBar } from './NavBar';

import styles from './Header.module.scss';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isTabletOrDesktop = useMatchMedia('(min-width: 640px)');

  const handleCloseMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    if (isTabletOrDesktop && isMenuOpen) {
      handleCloseMenu();
    }
  }, [isTabletOrDesktop, isMenuOpen, handleCloseMenu]);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.headerContent}>
          <Link to="/" className={styles.logoLink} aria-label="Home">
            <svg className={styles.logoIcon} aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}img/logo.svg`} />
            </svg>
          </Link>

          <button
            type="button"
            className={styles.burgerMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(prev => !prev)}
          >
            <svg className={styles.menuIcon} aria-hidden="true">
              <use
                href={`${import.meta.env.BASE_URL}img/sprite.svg#${isMenuOpen ? 'icon-close' : 'icon-menu'}`}
              />
            </svg>
          </button>

          <div className={styles.navWrapper}>
            <NavBar />
          </div>

          <div className={styles.actionWrapper}>
            <HeaderActions />
          </div>
        </div>
      </Container>

      <MenuOverlay isOpen={isMenuOpen} onClose={handleCloseMenu} />
    </header>
  );
};
