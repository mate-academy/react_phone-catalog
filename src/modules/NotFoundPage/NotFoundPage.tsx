import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.scss';

export const NotFoundPage = () => {
  return (
    <section className={styles['not-found']}>
      <h1 className={styles['not-found__title']}>Page not found</h1>
      <p className={styles['not-found__text']}>
        The page you are looking for does not exist.
      </p>
      <Link to="/" className={styles['not-found__link']}>
        Back to home
      </Link>
    </section>
  );
};
