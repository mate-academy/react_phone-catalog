import { Fragment } from 'react';
import { NavLink } from 'react-router-dom';
import homeIcon from '@/icons/Home.svg';
import chevronRightIcon from '@/icons/Chevron_Right.svg';
import styles from './Breadcrumbs.module.scss';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs = ({ items, className = '' }: BreadcrumbsProps) => (
  <nav
    aria-label="Breadcrumb"
    className={`${styles.breadcrumbs} ${className}`.trim()}
  >
    <NavLink to="/" end className={styles['breadcrumbs__link--home']}>
      <img src={homeIcon} alt="Go to home page" />
    </NavLink>

    {items.map((item, index) => {
      const isLast = index === items.length - 1;

      return (
        <Fragment key={`${item.label}-${index}`}>
          <img src={chevronRightIcon} alt="" aria-hidden="true" />

          {item.to && !isLast ? (
            <NavLink
              to={item.to}
              end
              className={`text-small ${styles.breadcrumbs__link}`}
            >
              {item.label}
            </NavLink>
          ) : (
            <span
              aria-current={isLast ? 'page' : undefined}
              className={`text-small ${styles.breadcrumbs__current}`}
            >
              {item.label}
            </span>
          )}
        </Fragment>
      );
    })}
  </nav>
);
