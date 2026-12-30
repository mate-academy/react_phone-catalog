import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './Footer.module.scss';
import { LuChevronUp } from 'react-icons/lu';

const REPOSITORY_URL = 'https://github.com/ilyhaha/react_phone-catalog';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footer__logo}>
          <img src={getAssetUrl('img/logo.png')} alt="" />
        </div>

        <div className={styles.footer__nav}>
          <a
            href={REPOSITORY_URL}
            className={styles.footer__nav__link}
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>
          <a
            href="https://github.com/ilyhaha"
            className={styles.footer__nav__link}
            target="_blank"
            rel="noreferrer"
          >
            contacts
          </a>
          <a
            href={`${REPOSITORY_URL}/blob/master/LICENSE`}
            className={styles.footer__nav__link}
            target="_blank"
            rel="noreferrer"
          >
            rights
          </a>
        </div>

        <button
          className={styles['footer__back-to-top']}
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            });
          }}
        >
          <p>Back to top</p>
          <div className={styles['footer__back-to-top--arrow']}>
            <LuChevronUp />
          </div>
        </button>
      </div>
    </footer>
  );
}
