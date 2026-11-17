import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.scss';

type Props = {
  category: string;
};

export const Breadcrumbs: React.FC<Props> = ({ category }) => (
  <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
    <Link to="/" className={styles.home} aria-label="Home">
      <i className="fa-solid fa-house" />
    </Link>
    <i className={`fa-solid fa-chevron-right ${styles.arrow}`} />
    <span className={styles.current}>{category}</span>
  </nav>
);
