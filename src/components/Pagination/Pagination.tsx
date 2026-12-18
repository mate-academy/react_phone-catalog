import React from 'react';
import classNames from 'classnames';
import styles from './Pagination.module.scss';

type Props = {
  pages: number[];
  currentPage: number;
  pagesCount: number;
  onPageChange: (page: number) => void;
};

export const Pagination: React.FC<Props> = ({
  pages,
  currentPage,
  pagesCount,
  onPageChange,
}) => (
  <nav className={styles.pagination} aria-label="Pagination">
    <button
      type="button"
      className={styles.button}
      aria-label="Previous page"
      disabled={currentPage === 1}
      onClick={() => onPageChange(currentPage - 1)}
    >
      <i className="fa-solid fa-chevron-left" />
    </button>

    {pages.map(page => (
      <button
        key={page}
        type="button"
        className={classNames(styles.button, {
          [styles.buttonActive]: page === currentPage,
        })}
        aria-current={page === currentPage ? 'page' : undefined}
        onClick={() => onPageChange(page)}
      >
        {page}
      </button>
    ))}

    <button
      type="button"
      className={styles.button}
      aria-label="Next page"
      disabled={currentPage === pagesCount}
      onClick={() => onPageChange(currentPage + 1)}
    >
      <i className="fa-solid fa-chevron-right" />
    </button>
  </nav>
);
