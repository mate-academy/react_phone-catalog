import { BackButton } from '../../modules/shared/components/BackButton';
import styles from './PageNotFound.module.scss';

export const PageNotFound = () => (
  <div className={styles.container}>
    <BackButton />

    <h1 className={styles.title}>Page not found</h1>
  </div>
);
