import React from 'react';
import styles from './ErrorMessage.module.scss';

type Props = {
  onReload: () => void;
};

export const ErrorMessage: React.FC<Props> = ({ onReload }) => (
  <div className={styles.error}>
    <p className={styles.text}>Something went wrong</p>
    <button type="button" className={styles.button} onClick={onReload}>
      Reload
    </button>
  </div>
);
