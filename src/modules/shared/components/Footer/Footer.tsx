import React from 'react';
import { Logo } from '../Logo';
import { Icon } from '../Icon';
import styles from './Footer.module.scss';

const REPO_URL = 'https://github.com/artem14883/react_phone-catalog';

const FOOTER_LINKS = [
  { href: REPO_URL, label: 'Github' },
  { href: `${REPO_URL}/issues`, label: 'Contacts' },
  { href: `${REPO_URL}/blob/master/LICENSE`, label: 'Rights' },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <Logo />

        <ul className={styles.links}>
          {FOOTER_LINKS.map(({ href, label }) => (
            <li key={label}>
              <a
                href={href}
                className={styles.link}
                target="_blank"
                rel="noreferrer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={styles.backToTop}
          onClick={scrollToTop}
        >
          Back to top
          <span className={styles.arrow}>
            <Icon name="arrowUp" />
          </span>
        </button>
      </div>
    </footer>
  );
};
