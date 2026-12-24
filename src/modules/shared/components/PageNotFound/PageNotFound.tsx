import styles from './PageNotFound.module.scss';

import { Link } from 'react-router-dom';

export const PageNotFound = () => {
  return (
    <div className={styles.notFound}>
      <div className={styles.notFound__content}>
        <Link className={styles.notFound__link} to="/">
          <img
            className={styles.notFound__image}
            src="img/page-not-found.png"
            alt="Page Not Found"
          />
        </Link>
        <h2 className={styles.notFound__title}>404</h2>
        <p className={styles.notFound__text}>
          Page not found. The page you are looking for doesn&apos;t exist or has
          been moved.
        </p>
        <Link className={styles.notFound__button} to="/">
          Go to home page
        </Link>
      </div>
    </div>
  );
};
