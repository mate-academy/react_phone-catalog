import React from 'react';
import styles from './ErrorState.module.scss';

type Props = {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export const ErrorState: React.FC<Props> = ({
  message,
  actionLabel = 'Reload',
  onAction,
  className = '',
}) => {
  return (
    <div className={`${styles.root} ${className}`.trim()} role="alert">
      <p className={styles.message}>{message}</p>

      {onAction && (
        <button className={styles.button} type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};
