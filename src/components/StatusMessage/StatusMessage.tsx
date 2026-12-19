import { Link } from 'react-router-dom';
import styles from './StatusMessage.module.scss';

type Props = {
  title: string;
  image?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionTo?: string;
};

export const StatusMessage = ({
  title,
  image,
  actionLabel,
  onAction,
  actionTo,
}: Props) => (
  <div className={styles.message}>
    {image && <img className={styles.image} src={image} alt="" />}
    <h2 className={styles.title}>{title}</h2>

    {actionLabel && actionTo && (
      <Link to={actionTo} className={styles.button}>
        {actionLabel}
      </Link>
    )}

    {actionLabel && onAction && (
      <button type="button" className={styles.button} onClick={onAction}>
        {actionLabel}
      </button>
    )}
  </div>
);
