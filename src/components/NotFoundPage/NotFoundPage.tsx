import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.scss';

type Props = {
  title?: string;
  image?: string;
};

export const NotFoundPage = ({
  title = 'Page not found',
  image = 'page-not-found.png',
}: Props) => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{title}</h1>

      <img
        src={`${import.meta.env.BASE_URL}img/${image}`}
        alt=""
        className={styles.image}
      />

      <Link to="/" className={styles.homeLink}>
        Back to home
      </Link>
    </div>
  );
};
