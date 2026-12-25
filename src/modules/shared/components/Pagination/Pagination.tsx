import styles from './Pagination.module.scss';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageNumbers: number[];
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  pageNumbers,
  onPageChange,
  className = '',
}: PaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className={`${styles.pagination} ${className}`.trim()}>
      <button
        type="button"
        className={`${styles.pagination__button} ${styles['pagination__button--arrow']}`}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        &lt;
      </button>

      <div className={styles.pagination__pages}>
        {pageNumbers.map(pageNumber => (
          <button
            key={pageNumber}
            type="button"
            className={styles.pagination__button}
            aria-current={currentPage === pageNumber ? 'page' : undefined}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      <button
        type="button"
        className={`${styles.pagination__button} ${styles['pagination__button--arrow']}`}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        &gt;
      </button>
    </div>
  );
};
