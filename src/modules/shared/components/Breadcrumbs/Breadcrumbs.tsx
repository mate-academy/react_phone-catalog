import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.scss';

import classNames from 'classnames';

type Props = {
  category?: string;
  title?: string;
};

export const Breadcrumbs = ({ category, title }: Props) => {
  const categoryTitle = category
    ? category[0].toUpperCase() + category?.slice(1)
    : '';

  return (
    <div className={styles.breadcrumbs}>
      <Link to={'/'} aria-label="Home">
        <span
          className={classNames(
            styles.breadcrumbs__icon,
            styles['breadcrumbs__icon--home'],
          )}
        ></span>
      </Link>

      {category && (
        <>
          <span
            className={classNames(
              styles.breadcrumbs__icon,
              styles['breadcrumbs__icon--arrow'],
            )}
          ></span>

          <Link
            to={`/${category}`}
            className={styles.breadcrumbs__categoryTitle}
          >
            {categoryTitle}
          </Link>
        </>
      )}

      {title && (
        <>
          <span
            className={classNames(
              styles.breadcrumbs__icon,
              styles['breadcrumbs__icon--arrow'],
            )}
          ></span>

          <p className={styles.breadcrumbs__categoryProduct}>{title}</p>
        </>
      )}
    </div>
  );
};
