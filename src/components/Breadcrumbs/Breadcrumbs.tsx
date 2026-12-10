import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../utils/categories';
import { capitalize } from '../../utils/capitalize';
import styles from './Breadcrumbs.module.scss';

type Props = {
  // category page / product page
  category?: Category;
  productName?: string;
  // pages without a category (Favourites, Cart): plain text after "Home"
  page?: string;
};

export const Breadcrumbs: React.FC<Props> = ({
  category,
  productName,
  page,
}) => (
  <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
    <Link to="/" className={styles.home} aria-label="Home">
      <i className="fa-solid fa-house" />
    </Link>

    <i className={`fa-solid fa-chevron-right ${styles.arrow}`} />

    {page && <span className={styles.current}>{page}</span>}

    {category && productName && (
      <>
        <Link to={`/${category}`} className={styles.link}>
          {capitalize(category)}
        </Link>

        <i className={`fa-solid fa-chevron-right ${styles.arrow}`} />

        <span className={styles.current}>{productName}</span>
      </>
    )}

    {category && !productName && (
      <span className={styles.current}>{capitalize(category)}</span>
    )}
  </nav>
);
