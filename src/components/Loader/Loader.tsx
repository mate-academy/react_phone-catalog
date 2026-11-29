import styles from './Loader.module.scss';

export const Loader = () => {
  return (
    <div className={styles.container} role="status">
      <div className={styles.spinner} aria-hidden="true" />
      <span>Loading products...</span>
    </div>
  );
};
