import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import classNames from 'classnames';
import { debounce } from '../../utils/debounce';
import { getSearchWith } from '../../utils/searchHelper';
import { Icon } from '../Icon';
import styles from './SearchField.module.scss';

type Props = {
  placeholder: string;
  className?: string;
};

export const SearchField: React.FC<Props> = ({ placeholder, className }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [value, setValue] = useState(searchParams.get('query') || '');

  const applyQuery = useMemo(
    () =>
      debounce((query: string) => {
        setSearchParams(
          currentParams =>
            getSearchWith(currentParams, {
              query: query.trim() || null,
              page: null,
            }),
          { replace: true },
        );
      }, 500),
    [setSearchParams],
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    applyQuery(event.target.value);
  };

  const handleClear = () => {
    setValue('');
    applyQuery('');
  };

  return (
    <div className={classNames(styles.field, className)}>
      <input
        type="search"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        aria-label={placeholder}
      />

      {value ? (
        <button
          type="button"
          className={styles.clear}
          onClick={handleClear}
          aria-label="Clear search"
        >
          <Icon name="close" />
        </button>
      ) : (
        <Icon name="search" className={styles.icon} />
      )}
    </div>
  );
};
