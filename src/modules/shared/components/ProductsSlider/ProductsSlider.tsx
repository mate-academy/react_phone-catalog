import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard';
import { Icon } from '../Icon';
import { Loader } from '../Loader';
import styles from './ProductsSlider.module.scss';

type Props = {
  title: string;
  products: Product[];
  showFullPrice?: boolean;
  isLoading?: boolean;
};

export const ProductsSlider: React.FC<Props> = ({
  title,
  products,
  showFullPrice = true,
  isLoading = false,
}) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateButtons = useCallback(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const maxScroll = track.scrollWidth - track.clientWidth;

    setCanScrollPrev(track.scrollLeft > 1);
    setCanScrollNext(track.scrollLeft < maxScroll - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return undefined;
    }

    track.scrollLeft = 0;
    updateButtons();

    const observer = new ResizeObserver(updateButtons);

    observer.observe(track);

    return () => observer.disconnect();
  }, [products, isLoading, updateButtons]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;

    if (!track || !card) {
      return;
    }

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <section className={styles.slider}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.button}
            onClick={() => scroll(-1)}
            disabled={!canScrollPrev}
            aria-label="Previous products"
          >
            <Icon name="arrowLeft" />
          </button>
          <button
            type="button"
            className={styles.button}
            onClick={() => scroll(1)}
            disabled={!canScrollNext}
            aria-label="Next products"
          >
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : (
        <ul className={styles.track} ref={trackRef} onScroll={updateButtons}>
          {products.map(product => (
            <li key={product.itemId} className={styles.item}>
              <ProductCard product={product} showFullPrice={showFullPrice} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
