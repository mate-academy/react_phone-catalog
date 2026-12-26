import styles from './Pagination.module.scss';

import classNames from 'classnames';

const MAX_VISIBLE_PAGES = 5;

export const Pagination = ({
  totalPages,
  currentPage,
  onPageChange,
}: {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}) => {
  const visibleCount = Math.min(totalPages, MAX_VISIBLE_PAGES);
  const firstPage = Math.min(
    Math.max(currentPage - Math.floor(visibleCount / 2), 1),
    totalPages - visibleCount + 1,
  );
  const pages = Array.from({ length: visibleCount }, (_, i) => firstPage + i);

  return (
    <div className={styles.pagination}>
      <button
        className={styles.pagination__button}
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        <span
          className={classNames(
            styles['pagination__button-icon'],
            styles['pagination__button-icon--left'],
          )}
        />
      </button>

      <div className={styles.pagination__items}>
        {pages.map(page => (
          <button
            className={classNames(styles.pagination__button, {
              [styles['pagination__button--active']]: page === currentPage,
            })}
            type="button"
            key={page}
            aria-current={page === currentPage ? 'page' : undefined}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        className={styles.pagination__button}
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        <span
          className={classNames(
            styles['pagination__button-icon'],
            styles['pagination__button-icon--right'],
          )}
        />
      </button>
    </div>
  );
};
