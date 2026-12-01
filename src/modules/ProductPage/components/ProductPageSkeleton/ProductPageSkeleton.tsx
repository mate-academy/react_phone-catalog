import { Skeleton } from '../../../shared/Skeleton';
import layout from '../../Product.module.scss';
import styles from './ProductPageSkeleton.module.scss';

// Same grid as the loaded page, so nothing jumps when the data arrives
export const ProductPageSkeleton = () => (
  <div className={layout['product-container']} aria-busy="true">
    <Skeleton className={styles.breadcrumbs} />
    <Skeleton className={styles.back} />
    <Skeleton className={styles.title} />

    <div className={layout.product}>
      <Skeleton className={`${layout.gallery} ${styles.gallery}`} />

      <div className={layout.details}>
        <div className={styles.details}>
          <Skeleton className={styles.options} />
          <Skeleton className={styles.options} />
          <Skeleton className={styles.price} />
          <Skeleton className={styles.buttons} />
          <Skeleton className={styles.specs} />
        </div>
      </div>

      <Skeleton className={`${layout.about} ${styles.text}`} />
      <Skeleton className={`${layout.techspec} ${styles.text}`} />
    </div>
  </div>
);
