import { Dropdown, DropdownOption } from '@/modules/shared/components/Dropdown';
import styles from './ProductsControls.module.scss';

interface ProductsControlsProps<TSort extends string, TPerPage extends string> {
  sort: TSort;
  sortOptions: DropdownOption<TSort>[];
  onSortChange: (nextSort: TSort) => void;
  perPage: TPerPage;
  perPageOptions: DropdownOption<TPerPage>[];
  onPerPageChange: (nextPerPage: TPerPage) => void;
  className?: string;
}

export const ProductsControls = <
  TSort extends string,
  TPerPage extends string,
>({
  sort,
  sortOptions,
  onSortChange,
  perPage,
  perPageOptions,
  onPerPageChange,
  className = '',
}: ProductsControlsProps<TSort, TPerPage>) => (
  <div className={`${styles.controls} ${className}`.trim()}>
    <Dropdown
      className={styles.controls__sort}
      label="Sort by"
      value={sort}
      options={sortOptions}
      onChange={onSortChange}
    />

    <Dropdown
      className={styles['controls__per-page']}
      label="Items on page"
      value={perPage}
      options={perPageOptions}
      onChange={onPerPageChange}
    />
  </div>
);
