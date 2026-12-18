import React from 'react';
import styles from './ErrorMessage.module.scss';

type Props = {
  message?: string;
  onReload: () => void;
};

export const ErrorMessage: React.FC<Props> = ({
  message = 'Something went wrong',
  onReload,
}) => (
  <div className={styles.error} role="alert">
    <p className={styles.text}>{message}</p>

    <button type="button" className={styles.button} onClick={onReload}>
      Reload
    </button>
  </div>
);
