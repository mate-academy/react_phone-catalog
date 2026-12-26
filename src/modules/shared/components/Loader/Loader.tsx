import styles from './Loader.module.scss';

export const Loader = () => {
  return (
    <div className={styles.loaderContainer} role="status" aria-label="Loading">
      <div className={styles.loader} />
      <span className={styles.visuallyHidden}>Loading...</span>
    </div>
  );
};
