import classNames from 'classnames';
import type { ReactNode } from 'react';
import { useId } from 'react';

import s from './RadioGroup.module.scss';

interface RadioGroupProps {
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  renderOption?: (option: string) => ReactNode;
  variant?: 'text' | 'swatch';
}

export const RadioGroup = ({
  legend,
  options,
  value,
  onChange,
  renderOption,
  variant = 'text',
}: RadioGroupProps) => {
  const groupId = useId();

  return (
    <fieldset className={s.group}>
      <legend className={s.legend}>{legend}</legend>

      <div className={s.options}>
        {options.map(option => (
          <label key={option} className={s.label} title={option}>
            <input
              className={s.input}
              type="radio"
              name={groupId}
              value={option}
              checked={value === option}
              aria-label={option}
              onChange={() => onChange(option)}
            />

            <span
              className={classNames(s.option, {
                [s.swatch]: variant === 'swatch',
              })}
            >
              {renderOption ? renderOption(option) : option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};
