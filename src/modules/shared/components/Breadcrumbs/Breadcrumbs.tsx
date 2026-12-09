import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../Icon';
import styles from './Breadcrumbs.module.scss';

export type BreadcrumbItem = {
  label: string;
  to?: string;
};

type Props = {
  items: BreadcrumbItem[];
};

export const Breadcrumbs: React.FC<Props> = ({ items }) => (
  <nav aria-label="Breadcrumbs">
    <ul className={styles.list}>
      <li className={styles.item}>
        <Link to="/" className={styles.home} aria-label="Home page">
          <Icon name="home" />
        </Link>
      </li>

      {items.map(({ label, to }) => (
        <li key={label} className={styles.item}>
          <Icon name="arrowRight" className={styles.separator} />
          {to ? (
            <Link to={to} className={styles.link}>
              {label}
            </Link>
          ) : (
            <span className={styles.current}>{label}</span>
          )}
        </li>
      ))}
    </ul>
  </nav>
);
