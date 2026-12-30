import styles from './Loader.module.scss';

type Props = {
  label?: string;
};

export const Loader = ({ label = 'Loading...' }: Props) => (
  <div className={styles.loader} role="status">
    <span className={styles.spinner} aria-hidden="true" />
    <span>{label}</span>
  </div>
);
