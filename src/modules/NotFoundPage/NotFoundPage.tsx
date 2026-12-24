import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.scss';

export const NotFoundPage = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.page_title}>Page not found</h1>

      <Link className={styles.page_link} to="/">
        Click here to go home
      </Link>
    </div>
  );
};
