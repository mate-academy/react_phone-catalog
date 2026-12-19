import classNames from 'classnames';
import { SliderButton } from '../SliderButton';
import styles from './Pagination.module.scss';

type Props = {
  total: number;
  current: number;
  onChange: (page: number) => void;
};

const WINDOW = 4;

export const Pagination = ({ total, current, onChange }: Props) => {
  if (total <= 1) {
    return null;
  }

  const start = Math.min(
    Math.max(1, current - Math.floor(WINDOW / 2)),
    Math.max(1, total - WINDOW + 1),
  );
  const end = Math.min(total, start + WINDOW - 1);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <SliderButton
        direction="left"
        label="Previous page"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      />

      {pages.map(page => (
        <button
          key={page}
          type="button"
          className={classNames(styles.page, {
            [styles.selected]: page === current,
          })}
          aria-current={page === current ? 'page' : undefined}
          onClick={() => onChange(page)}
        >
          {page}
        </button>
      ))}

      <SliderButton
        direction="right"
        label="Next page"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
      />
    </nav>
  );
};
