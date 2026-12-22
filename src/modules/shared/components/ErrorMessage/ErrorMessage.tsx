import styles from './ErrorMessage.module.scss';

export const ErrorMessage = ({ onReload }: { onReload: () => void }) => {
  return (
    <div className={styles.error}>
      <h2 className={styles.error__title}>Something went wrong</h2>
      <button className={styles.error__reloadButton} onClick={onReload}>
        Reload
      </button>
    </div>
  );
};
