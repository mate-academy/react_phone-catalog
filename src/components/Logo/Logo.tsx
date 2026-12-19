import { Link } from 'react-router-dom';
import styles from './Logo.module.scss';

export const Logo = ({ className }: { className?: string }) => (
  <Link
    to="/"
    className={`${styles.logo} ${className ?? ''}`}
    aria-label="Nice Gadgets"
  >
    <span className={styles.nice}>nice</span>
    <span className={styles.gadgets}>gadgets</span>
    <span className={styles.dot} />
  </Link>
);
