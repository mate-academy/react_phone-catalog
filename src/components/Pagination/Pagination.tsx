import styles from './Pagination.module.scss';

import classNames from 'classnames';

import { BASE_URL } from '../../constants/config';

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: Props) => {
  const visiblePages = 4;

  const startPage =
    Math.floor((currentPage - 1) / visiblePages) * visiblePages + 1;

  const pages = Array.from(
    { length: Math.min(visiblePages, totalPages - startPage + 1) },
    (_, index) => startPage + index,
  );

  return (
    <nav aria-label="Pagination" className={styles.pagination}>
      <button
        type="button"
        className={styles.arrow}
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <img src={`${BASE_URL}img/icons/arrow-left.svg`} alt="" />
      </button>

      {pages.map(page => (
        <button
          key={page}
          type="button"
          className={classNames(styles.pageButton, {
            [styles.active]: currentPage === page,
          })}
          onClick={() => onPageChange(page)}
          aria-current={currentPage === page ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        className={styles.arrow}
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <img src={`${BASE_URL}img/icons/arrow-right.svg`} alt="" />
      </button>
    </nav>
  );
};
