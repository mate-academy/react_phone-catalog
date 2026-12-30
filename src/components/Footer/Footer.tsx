import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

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
        <Link to="/" className={styles.logoLink}>
          <img
            src={`${import.meta.env.BASE_URL}img/logo.svg`}
            alt="Nice Gadgets — Home"
            width={89}
            height={32}
          />
        </Link>

        <nav aria-label="Footer navigation" className={styles.navigation}>
          <a href="https://github.com/Denis-Melnikov-dev/react_phone-catalog">
            GitHub
          </a>
          <a href="#">Contacts</a>
          <a href="#">Rights</a>
        </nav>
        <button
          type="button"
          onClick={handleBackToTop}
          className={styles.backToTop}
        >
          <span>Back to top</span>

          <span className={styles.backToTopIcon}>
            <img
              src={`${import.meta.env.BASE_URL}img/icons/chevron-up.svg`}
              alt=""
              width={16}
              height={16}
            />
          </span>
        </button>
      </div>
    </footer>
  );
};
