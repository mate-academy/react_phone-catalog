import { Link } from 'react-router-dom';
import { getAssetUrl } from '../../utils/getAssetUrl';
import styles from './NotFoundPage.module.scss';

export function NotFoundPage() {
  return (
    <main className={styles['not-found']}>
      <div className="container">
        <div className={styles['not-found__content']}>
          <img
            className={styles['not-found__image']}
            src={getAssetUrl('img/page-not-found.png')}
            alt="404 — page not found"
          />

          <h1 className={styles['not-found__title']}>Page not found</h1>
          <p className={styles['not-found__text']}>
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>

          <Link to="/" className={styles['not-found__link']}>
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
