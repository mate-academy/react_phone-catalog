import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_content}>
        <Link to="/" className={styles.footer_logo}>
          <img src="./img/icons/Logo.svg" alt="Nice Gadgets" />
        </Link>

        <div className={styles.footer_links}>
          <a
            className={styles.footer_link}
            href="https://github.com/krivchenkov321-Serhii"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB
          </a>

          <a
            className={styles.footer_link}
            href="mailto:contact@nicegadgets.com"
          >
            CONTACTS
          </a>

          <a className={styles.footer_link} href="">
            RIGHTS
          </a>
        </div>

        <div className={styles.footer_backBlock}>
          <span className={styles.footer_backToTop}>Back to top</span>

          <button
            type="button"
            className={styles.footer_upButton}
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              });
            }}
          >
            <img src="./img/icons/Arrow.svg" alt="Left button" />
          </button>
        </div>
      </div>
    </footer>
  );
};
