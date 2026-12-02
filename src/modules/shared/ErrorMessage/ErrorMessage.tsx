import { Button } from '../Button';
import styles from './ErrorMessage.module.scss';

export const ErrorMessage = () => (
  <div className={styles.error} role="alert">
    <p className="text-body">Something went wrong. Please try again later.</p>

    <Button onClick={() => window.location.reload()}>Reload</Button>
  </div>
);
