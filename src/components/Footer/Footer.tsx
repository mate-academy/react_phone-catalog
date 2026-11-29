import styles from './Footer.module.scss';

import { BASE_URL } from '../../constants/config';

export const Footer = () => {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <a href="/" className={styles.logoLink} aria-label="Go to home page">
          <img
            src={`${BASE_URL}img/icons/logo.svg`}
            alt="Nice Gadgets"
            className={styles.logo}
          />
        </a>

        <div className={styles.links}>
          <a
            href="https://github.com/joselangoni"
            target="blank"
            rel="noreferrer"
            className={styles.link}
          >
            Github
          </a>

          <span className={styles.link}>Contacts</span>

          <span className={styles.link}>Rights</span>
        </div>

        <button
          type="button"
          className={styles.backToTop}
          onClick={handleBackToTop}
        >
          <span>Back to top</span>

          <span className={styles.backToTop}>
            <img src={`${BASE_URL}img/icons/chevron-up.svg`} alt="" />
          </span>
        </button>
      </div>
    </footer>
  );
};
