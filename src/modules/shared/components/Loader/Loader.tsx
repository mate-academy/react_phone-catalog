import styles from './Loader.module.scss';

type Props = {
  label?: string;
};

export function Loader({ label = 'Loading' }: Props) {
  return (
    <div className={styles.loader} role="status" aria-label={label}>
      <span className={styles.loader__spinner} aria-hidden="true" />
    </div>
  );
}
