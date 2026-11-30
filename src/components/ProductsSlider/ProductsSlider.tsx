import React, { useCallback, useEffect, useRef, useState } from 'react';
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

export const ProductsSlider: React.FC<Props> = ({
  title,
  products,
  isLoading,
  hasError,
  onRetry,
  skeletonCount = 4,
  compactImages = false,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  const updateControls = useCallback(() => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    const { scrollLeft, clientWidth, scrollWidth } = viewport;

    setCanGoBack(scrollLeft > 1);
    setCanGoForward(scrollLeft + clientWidth < scrollWidth - 1);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return undefined;
    }

    const observer = new ResizeObserver(updateControls);

    observer.observe(viewport);
    updateControls();

    return () => observer.disconnect();
  }, [hasError, isLoading, products.length, updateControls]);

  const scrollByCard = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    const cards = viewport?.firstElementChild?.children;

    if (!viewport || !cards || cards.length < 2) {
      return;
    }

    const cardStep =
      cards[1].getBoundingClientRect().left -
      cards[0].getBoundingClientRect().left;

    viewport.scrollBy({ left: direction * cardStep, behavior: 'smooth' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.top}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.sliderBtn} ${styles.sliderBtnPrev}`}
            aria-label="Previous"
            disabled={!canGoBack}
            onClick={() => scrollByCard(-1)}
          />

          <button
            type="button"
            className={styles.sliderBtn}
            aria-label="Next"
            disabled={!canGoForward}
            onClick={() => scrollByCard(1)}
          />
        </div>
      </div>

      <div
        ref={viewportRef}
        className={styles.content}
        onScroll={updateControls}
      >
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
            products={products}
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
