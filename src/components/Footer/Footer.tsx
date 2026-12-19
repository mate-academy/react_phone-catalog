import { Logo } from '../Logo';
import { ChevronUp } from '../Icons';
import styles from './Footer.module.scss';

const REPO = 'https://github.com/yukie-kameoka/react_phone-catalog';

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <Logo />
        </div>

        <nav className={styles.links} aria-label="Footer">
          <a href={REPO} target="_blank" rel="noreferrer">
            Github
          </a>
          <a
            href="https://github.com/yukie-kameoka"
            target="_blank"
            rel="noreferrer"
          >
            Contacts
          </a>
          <a
            href={`${REPO}/blob/develop/LICENSE`}
            target="_blank"
            rel="noreferrer"
          >
            Rights
          </a>
        </nav>

        <button type="button" className={styles.top} onClick={scrollToTop}>
          <span>Back to top</span>
          <span className={styles.arrow}>
            <ChevronUp />
          </span>
        </button>
      </div>
    </footer>
  );
};
