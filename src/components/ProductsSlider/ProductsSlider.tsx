import { useState, useRef, useEffect } from 'react';

import type { Product } from '../../types/product';
import { ProductCard } from '../ProductCard';

import styles from './ProductsSlider.module.scss';

import { BASE_URL } from '../../constants/config';

interface Props {
  products: Product[];
  title: string;
}

export const ProductsSlider = ({ products, title }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);
  const [cardStep, setCardStep] = useState(0);

  const viewportRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  const offset = Math.min(currentIndex * cardStep, maxOffset);

  const isAtStart = currentIndex === 0;
  const isAtEnd = offset >= maxOffset;

  const handleNext = () => {
    setCurrentIndex(current => Math.min(current + 1, products.length - 1));
  };

  const handlePrevious = () => {
    setCurrentIndex(current => Math.max(current - 1, 0));
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const productsTrack = productsRef.current;

    if (!viewport || !productsTrack) {
      return;
    }

    const updateSliderMeasurements = () => {
      const newMaxOffset = productsTrack.scrollWidth - viewport.clientWidth;

      setMaxOffset(Math.max(newMaxOffset, 0));

      const firstCard = productsTrack.children[0];
      const secondCard = productsTrack.children[1];

      if (firstCard && secondCard) {
        const firstCardLeft = firstCard.getBoundingClientRect().left;

        const secondCardLeft = secondCard.getBoundingClientRect().left;

        setCardStep(secondCardLeft - firstCardLeft);
      }
    };

    updateSliderMeasurements();

    window.addEventListener('resize', updateSliderMeasurements);

    return () => {
      window.removeEventListener('resize', updateSliderMeasurements);
    };
  }, [products]);

  return (
    <div className={styles.slider}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Previous products"
            onClick={handlePrevious}
            disabled={isAtStart}
          >
            <img src={`${BASE_URL}img/icons/arrow-left.svg`} alt="" />
          </button>

          <button
            type="button"
            className={styles.arrow}
            aria-label="Next products"
            onClick={handleNext}
            disabled={isAtEnd}
          >
            <img src={`${BASE_URL}img/icons/arrow-right.svg`} alt="" />
          </button>
        </div>
      </div>

      <div className={styles.viewport} ref={viewportRef}>
        <div
          className={styles.products}
          ref={productsRef}
          style={{ transform: `translateX(-${offset}px)` }}
        >
          {products.map(product => (
            <ProductCard key={product.itemId} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
