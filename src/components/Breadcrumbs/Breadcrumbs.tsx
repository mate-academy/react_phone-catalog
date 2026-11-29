import { Link } from 'react-router-dom';

import styles from './Breadcrumbs.module.scss';

import { BASE_URL } from '../../constants/config';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface Props {
  items: BreadcrumbItem[];
}

export const Breadcrumbs = ({ items }: Props) => {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <ol className={styles.list}>
        <li className={styles.item}>
          <Link to="/" className={styles.homeLink} aria-label="Home">
            <img src={`${BASE_URL}img/icons/home.svg`} alt="" />
          </Link>
        </li>

        {items.map(item => (
          <li key={item.label} className={styles.item}>
            <span className={styles.separator} aria-hidden="true">
              <img src={`${BASE_URL}img/icons/arrow-right-gray.svg`} alt="" />
            </span>

            {item.path ? (
              <Link to={item.path} className={styles.link}>
                {item.label}
              </Link>
            ) : (
              <span className={styles.currentPage} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
