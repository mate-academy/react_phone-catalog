import styles from './ErrorMessage.module.scss';

type Props = {
  message?: string;
  onRetry: () => void;
};

export const ErrorMessage: React.FC<Props> = ({
  message = 'Something went wrong',
  onRetry,
}) => {
  return (
    <div className={styles.error}>
      <p className={styles.error_message}>{message}</p>

      <button className={styles.retryButton} type="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
};
