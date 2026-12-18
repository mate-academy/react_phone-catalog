import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import styles from './Select.module.scss';

export type SelectOption = {
  value: string;
  label: string;
};

type Props = {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export const Select: React.FC<Props> = ({
  label,
  options,
  value,
  onChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find(option => option.value === value);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleSelect = (newValue: string) => {
    onChange(newValue);
    setIsOpen(false);
  };

  return (
    <div className={classNames(styles.select, className)} ref={rootRef}>
      <span className={styles.label}>{label}</span>

      <button
        type="button"
        className={classNames(styles.trigger, {
          [styles.triggerOpen]: isOpen,
        })}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(current => !current)}
      >
        {selected?.label}
        <i
          className={classNames(
            'fa-solid',
            isOpen ? 'fa-chevron-up' : 'fa-chevron-down',
            styles.arrow,
          )}
        />
      </button>

      {isOpen && (
        <ul className={styles.list} role="listbox">
          {options.map(option => (
            <li key={option.value} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={option.value === value}
                className={classNames(styles.option, {
                  [styles.optionSelected]: option.value === value,
                })}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
