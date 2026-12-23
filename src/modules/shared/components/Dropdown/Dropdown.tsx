import { useEffect, useRef, useState } from 'react';
import styles from './Dropdown.module.scss';

export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
}

interface DropdownProps<T extends string = string> {
  className?: string;
  label?: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
}

export const Dropdown = <T extends string = string>({
  className = '',
  label,
  value,
  options,
  onChange,
}: DropdownProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className={`${styles.dropdown} ${className}`.trim()} ref={rootRef}>
      {label && <span className={styles.dropdown__label}>{label}</span>}

      <div className={styles.dropdown__control}>
        <button
          type="button"
          aria-expanded={isOpen}
          className={`${styles.dropdown__trigger} ${
            isOpen ? styles['dropdown__trigger--open'] : ''
          }`}
          onClick={() => setIsOpen(prev => !prev)}
        >
          <span className={styles.dropdown__value}>
            {selectedOption?.label ?? value}
          </span>
          <span
            aria-hidden="true"
            className={`${styles.dropdown__chevron} ${
              isOpen ? styles['dropdown__chevron--open'] : ''
            }`}
          />
        </button>

        {isOpen && (
          <ul role="listbox" className={styles.dropdown__menu}>
            {options.map(option => {
              const isSelected = option.value === value;

              return (
                <li key={option.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    className={`${styles.dropdown__item} ${
                      isSelected ? styles['dropdown__item--selected'] : ''
                    }`}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                  >
                    {option.label}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
