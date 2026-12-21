import { motion } from 'motion/react';
import { useId } from 'react';
import styles from './Segmented.module.scss';

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedProps<T>) {
  const id = useId();

  return (
    <div className={styles.group} role="radiogroup" aria-label={label}>
      {options.map(option => {
        const active = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            className={`${styles.option} ${active ? styles.active : ''}`}
            onClick={() => onChange(option.value)}
          >
            {active && (
              <motion.span
                layoutId={`segmented-${id}`}
                className={styles.thumb}
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
              />
            )}
            <span className={styles.text}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
