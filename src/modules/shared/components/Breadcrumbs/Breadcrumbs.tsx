import classNames from 'classnames';
import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './Breadcrumbs.module.scss';
import { LuChevronRight } from 'react-icons/lu';
import { Link, useLocation } from 'react-router-dom';
import type { Category } from '../../../../types/types';

type Props = {
  productCategory?: Category;
  productName?: string;
};

export function Breadcrumbs({ productCategory, productName }: Props) {
  const { pathname } = useLocation();

  if (productCategory && productName) {
    const categoryName = {
      phones: 'Phones',
      tablets: 'Tablets',
      accessories: 'Accessories',
    }[productCategory];

    return (
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link to="/" className={styles.breadcrumbs__home} aria-label="Home">
          <img src={getAssetUrl('img/icons/Home.svg')} alt="" />
        </Link>
        <div
          className={`${styles.breadcrumbs__item} ${styles['breadcrumbs__item--category']}`}
        >
          <LuChevronRight aria-hidden="true" />
          <Link
            to={`/${productCategory}`}
            className={`${styles.breadcrumbs__link} ${styles.active}`}
          >
            {categoryName}
          </Link>
        </div>
        <div
          className={`${styles.breadcrumbs__item} ${styles['breadcrumbs__item--current']}`}
          aria-current="page"
        >
          <LuChevronRight aria-hidden="true" />
          <span className={styles.breadcrumbs__current}>{productName}</span>
        </div>
      </nav>
    );
  }

  const paths = pathname.split('/').filter(Boolean);

  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <Link to="/" className={styles.breadcrumbs__home}>
        <img src={getAssetUrl('img/icons/Home.svg')} alt="" />
      </Link>

      {paths.map((path, index) => (
        <div className={styles.breadcrumbs__item} key={path}>
          <LuChevronRight />

          <Link
            to={`/${paths.slice(0, index + 1).join('/')}`}
            className={classNames(styles.breadcrumbs__link, {
              [styles.active]: paths.length > 1 && index === 0,
            })}
          >
            {path.charAt(0).toUpperCase() + path.slice(1)}
          </Link>
        </div>
      ))}
    </nav>
  );
}
