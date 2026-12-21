import styles from './Loader.module.scss';

interface SkeletonGridProps {
  count?: number;
}

const ProductSkeleton = () => (
  <div className={styles.card} aria-hidden="true">
    <div className={`${styles.block} ${styles.image}`} />
    <div className={`${styles.block} ${styles.line}`} />
    <div className={`${styles.block} ${styles.lineShort}`} />
    <div className={`${styles.block} ${styles.button}`} />
  </div>
);

export const Loader = ({ count = 8 }: SkeletonGridProps) => (
  <div className={styles.grid} role="status" aria-label="Loading">
    {Array.from({ length: count }, (_, index) => (
      <ProductSkeleton key={index} />
    ))}
  </div>
);
