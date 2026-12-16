import { useId, type ChangeEvent } from 'react';

import s from './Select.module.scss';

export interface SelectOption<T extends string> {
  label: string;
  value: T;
}

interface SelectProps<T extends string> {
  label: string;
  options: readonly SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export const Select = <T extends string>({
  label,
  options,
  value,
  onChange,
}: SelectProps<T>) => {
  const id = useId();

  const onChangeHandler = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = options.find(
      option => option.value === e.target.value,
    );

    if (selectedOption) {
      onChange(selectedOption.value);
    }
  };

  return (
    <div className={s.container}>
      <label htmlFor={id} className={s.label}>
        {label}
      </label>

      <div className={s.field}>
        <select
          id={id}
          className={s.select}
          value={value}
          onChange={onChangeHandler}
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <svg className={s.icon} aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-bottom`} />
        </svg>
      </div>
    </div>
  );
};
