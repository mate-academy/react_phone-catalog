import React, { useId } from 'react';
import classNames from 'classnames';
import { Icon } from '../Icon';
import styles from './Select.module.scss';

export type SelectOption = {
  value: string;
  label: string;
};

type Props = {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
};

export const Select: React.FC<Props> = ({
  label,
  value,
  options,
  onChange,
  className,
}) => {
  const id = useId();

  return (
    <div className={classNames(styles.field, className)}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.control}>
        <select
          id={id}
          className={styles.select}
          value={value}
          onChange={event => onChange(event.target.value)}
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="arrowDown" className={styles.arrow} />
      </div>
    </div>
  );
};
