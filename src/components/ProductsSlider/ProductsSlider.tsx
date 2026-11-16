import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Product } from '../../types/Product';
import { ProductCard } from '../ProductCard';
import styles from './ProductsSlider.module.scss';

type Props = {
  title: string;
  products: Product[];
  showFullPrice?: boolean;
};

export const ProductsSlider: React.FC<Props> = ({
  title,
  products,
  showFullPrice = true,
}) => {
  const listRef = useRef<HTMLUListElement>(null);
  const [isStart, setIsStart] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handlePrev = () => {
    const list = listRef.current;

    if (list) {
      list.scrollBy({ left: -list.clientWidth, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    const list = listRef.current;

    if (list) {
      list.scrollBy({ left: list.clientWidth, behavior: 'smooth' });
    }
  };

  const updateButtons = useCallback(() => {
    const list = listRef.current;

    if (list) {
      setIsStart(list.scrollLeft === 0);
      setIsEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
    }
  }, []);

  useEffect(() => {
    updateButtons();
  }, [products, updateButtons]);

  return (
    <section className={styles.slider}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.button}
            aria-label="Previous products"
            onClick={handlePrev}
            disabled={isStart}
          >
            <i className="fa-solid fa-chevron-left" />
          </button>

          <button
            type="button"
            className={styles.button}
            aria-label="Next products"
            onClick={handleNext}
            disabled={isEnd}
          >
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      </div>

      <ul className={styles.list} ref={listRef} onScroll={updateButtons}>
        {products.map(product => (
          <li key={product.id} className={styles.item}>
            <ProductCard product={product} showFullPrice={showFullPrice} />
          </li>
        ))}
      </ul>
    </section>
  );
};
