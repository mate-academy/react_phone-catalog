import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../utils/categories';
import { capitalize } from '../../utils/capitalize';
import styles from './Breadcrumbs.module.scss';

type Props = {
  category: Category;
  productName?: string;
};

export const Breadcrumbs: React.FC<Props> = ({ category, productName }) => (
  <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
    <Link to="/" className={styles.home} aria-label="Home">
      <i className="fa-solid fa-house" />
    </Link>

    <i className={`fa-solid fa-chevron-right ${styles.arrow}`} />

    {productName ? (
      <>
        <Link to={`/${category}`} className={styles.link}>
          {capitalize(category)}
        </Link>

        <i className={`fa-solid fa-chevron-right ${styles.arrow}`} />

        <span className={styles.current}>{productName}</span>
      </>
    ) : (
      <span className={styles.current}>{capitalize(category)}</span>
    )}
  </nav>
);
