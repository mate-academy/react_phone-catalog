import React from 'react';
import styles from './Loader.module.scss';

type Props = {
  label?: string;
  className?: string;
};

export const Loader: React.FC<Props> = ({
  label = 'Loading...',
  className = '',
}) => {
  return (
    <div
      className={`${styles.root} ${className}`.trim()}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <span className={styles.spinner} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  );
};
