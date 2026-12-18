import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <Link to="/" className={styles.logo}>
        <img
          src={`${import.meta.env.BASE_URL}img/Logo.png`}
          alt="Nice Gadgets"
          className={styles.logoImg}
        />
      </Link>

      <nav className={styles.links}>
        <a
          href="https://github.com/tkrylataja"
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          GitHub
        </a>

        <a href="mailto:tkrylataja@gmail.com" className={styles.link}>
          Contacts
        </a>

        <Link to="/" className={styles.link} onClick={scrollToTop}>
          Rights
        </Link>
      </nav>

      <button type="button" className={styles.backToTop} onClick={scrollToTop}>
        <span className={styles.backToTopText}>Back to top</span>
        <span className={styles.backToTopIcon}>
          <i className="fa-solid fa-chevron-up" />
        </span>
      </button>
    </footer>
  );
};
