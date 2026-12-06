import React from 'react';
import classNames from 'classnames';
import { getVisiblePages } from '../../utils/pagination';
import { Icon } from '../Icon';
import styles from './Pagination.module.scss';

type Props = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export const Pagination: React.FC<Props> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.button}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <Icon name="arrowLeft" />
      </button>

      <ul className={styles.pages}>
        {pages.map(page => (
          <li key={page}>
            <button
              type="button"
              className={classNames(styles.button, {
                [styles.active]: page === currentPage,
              })}
              onClick={() => onPageChange(page)}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={styles.button}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <Icon name="arrowRight" />
      </button>
    </nav>
  );
};
