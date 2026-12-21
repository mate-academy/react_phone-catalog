import { Icon } from '../Icon';
import styles from './Pagination.module.scss';

interface PaginationProps {
  page: number;
  perPage: number;
  total: number;
  onPageChange: (page: number) => void;
}

function getPages(page: number, totalPages: number): Array<number | '…'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: Array<number | '…'> = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);

  if (start > 2) {
    pages.push('…');
  }

  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }

  if (end < totalPages - 1) {
    pages.push('…');
  }

  pages.push(totalPages);

  return pages;
}

export const Pagination = ({
  page,
  perPage,
  total,
  onPageChange,
}: PaginationProps) => {
  const totalPages = perPage > 0 ? Math.ceil(total / perPage) : 1;

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.arrow}
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
      >
        <Icon name="chevron-left" size={18} />
      </button>
      <ul className={styles.pages}>
        {getPages(page, totalPages).map((item, index) => (
          <li key={`${item}-${index}`}>
            {item === '…' ? (
              <span className={styles.dots}>…</span>
            ) : (
              <button
                type="button"
                className={`${styles.page} ${item === page ? styles.active : ''}`}
                onClick={() => onPageChange(item)}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Page ${item}`}
              >
                {item}
              </button>
            )}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={styles.arrow}
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
      >
        <Icon name="chevron-right" size={18} />
      </button>
    </nav>
  );
};
