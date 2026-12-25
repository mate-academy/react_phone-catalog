import { useEffect, useRef, useState } from 'react';
import type { Product } from '../../../types';
import { ProductCard } from '../../../modules/shared/components/ProductCard';
import styles from './ProductsSlider.module.scss';

type Props = {
  title: string;
  products: Product[];
};

export const ProductsSlider = ({ title, products }: Props) => {
  const productsRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (!productsRef.current) {
      return;
    }

    productsRef.current.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  const updateScrollButtons = () => {
    const element = productsRef.current;

    if (!element) {
      return;
    }

    setCanScrollLeft(element.scrollLeft > 0);

    setCanScrollRight(
      element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
    );
  };

  useEffect(() => {
    updateScrollButtons();
  }, [products]);

  return (
    <section className={styles.productsSlider}>
      <div className={styles.header}>
        <h2 className={styles.header_title}>{title}</h2>

        <div className={styles.header_controls}>
          <button
            className={styles.header_control}
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            disabled={!canScrollLeft}
          >
            <img
              className={styles.header_iconArrow}
              src="./img/icons/Arrow.svg"
              alt="Left button"
            />
          </button>

          <button
            className={styles.header_control}
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            disabled={!canScrollRight}
          >
            <img src="./img/icons/Arrow.svg" alt="Right button" />
          </button>
        </div>
      </div>

      <div
        className={styles.products}
        ref={productsRef}
        onScroll={updateScrollButtons}
      >
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
