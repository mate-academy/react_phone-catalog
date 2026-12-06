import React from 'react';
import { Select } from '../../../shared/components/Select';
import { PER_PAGE_OPTIONS, SORT_OPTIONS } from '../../constants';
import styles from './CatalogControls.module.scss';

type Props = {
  sort: string;
  perPage: string;
  onSortChange: (value: string) => void;
  onPerPageChange: (value: string) => void;
};

export const CatalogControls: React.FC<Props> = ({
  sort,
  perPage,
  onSortChange,
  onPerPageChange,
}) => (
  <div className={styles.controls}>
    <Select
      label="Sort by"
      value={sort}
      options={SORT_OPTIONS}
      onChange={onSortChange}
      className={styles.sort}
    />
    <Select
      label="Items on page"
      value={perPage}
      options={PER_PAGE_OPTIONS}
      onChange={onPerPageChange}
      className={styles.perPage}
    />
  </div>
);
