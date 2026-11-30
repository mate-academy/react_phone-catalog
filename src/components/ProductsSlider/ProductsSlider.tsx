import React, { useMemo, useState } from 'react';
import { ErrorState } from '../ErrorState';
import { ProductsList } from '../ProductsList';
import type { Product } from '../../types/Product';
import styles from './ProductsSlider.module.scss';

type Props = {
  title: string;
  products: Product[];
  isLoading: boolean;
  hasError: boolean;
  onRetry: () => void;
  skeletonCount?: number;
  compactImages?: boolean;
};

const PRODUCTS_PER_VIEW = 4;

export const ProductsSlider: React.FC<Props> = ({
  title,
  products,
  isLoading,
  hasError,
  onRetry,
  skeletonCount = 4,
  compactImages = false,
}) => {
  const [startIndex, setStartIndex] = useState(0);

  const maxIndex = Math.max(0, products.length - PRODUCTS_PER_VIEW);

  const visibleProducts = useMemo(
    () => products.slice(startIndex, startIndex + PRODUCTS_PER_VIEW),
    [products, startIndex],
  );

  const goPrev = () => setStartIndex(current => Math.max(0, current - 1));
  const goNext = () =>
    setStartIndex(current => Math.min(maxIndex, current + 1));

  return (
    <section className={styles.section}>
      <div className={styles.top}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.sliderBtn} ${styles.sliderBtnPrev}`}
            aria-label="Previous"
            disabled={startIndex === 0}
            onClick={goPrev}
          />

          <button
            type="button"
            className={styles.sliderBtn}
            aria-label="Next"
            disabled={startIndex >= maxIndex}
            onClick={goNext}
          />
        </div>
      </div>

      <div className={styles.content}>
        {isLoading && (
          <div className={styles.skeletonGrid}>
            {Array.from({ length: skeletonCount }).map((_, i) => (
              <div
                className={styles.skeletonCard}
                key={`${title}-skeleton-${i}`}
              >
                <div className={styles.skeletonImage} />
                <div className={styles.skeletonTitle}>Loading product...</div>
                <div className={styles.skeletonPrice}>$0</div>
                <button className={styles.skeletonButton} type="button">
                  Add to cart
                </button>
              </div>
            ))}
          </div>
        )}

        {!isLoading && !hasError && (
          <ProductsList
            products={visibleProducts}
            className={styles.sliderList}
            compactImages={compactImages}
          />
        )}
      </div>

      {hasError && (
        <ErrorState
          message="Unable to load products right now."
          onAction={onRetry}
        />
      )}
    </section>
  );
};
