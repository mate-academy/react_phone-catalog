import { useCallback, useEffect, useRef, useState } from 'react';
import cn from 'classnames';

import styles from './ProductsSlider.module.scss';
import arrowLeft from '../../images/icons/arrow-left.svg';
import arrowRight from '../../images/icons/arrow-right.svg';
import { Product } from '../../types/Product';
import { ProductCard } from '../ProductCard';

type Props = {
  title: string;
  products: Product[];
  showDiscount: boolean;
};
const GAP = 16;

export const ProductsSlider = ({ title, products, showDiscount }: Props) => {
  const itemsRef = useRef<HTMLDivElement>(null);
  const [isStart, setIsStart] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateButtons = useCallback(() => {
    const list = itemsRef.current;

    if (!list) {
      return;
    }

    setIsStart(list.scrollLeft <= 1);
    setIsEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateButtons();

    window.addEventListener('resize', updateButtons);

    return () => {
      window.removeEventListener('resize', updateButtons);
    };
  }, [updateButtons, products]);

  const scroll = (direction: 1 | -1) => {
    const list = itemsRef.current;
    const firstItem = list?.firstElementChild;

    if (!list || !firstItem) {
      return;
    }

    const step = firstItem.getBoundingClientRect().width + GAP;

    list.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section className={styles.slider}>
      <div className={styles.slider__header}>
        <h2 className={styles.slider__title}>{title}</h2>

        <div className={styles.slider__buttons}>
          <button
            className={cn(
              styles.slider__button,
              styles['slider__button--prev'],
            )}
            type="button"
            aria-label="Prev item"
            onClick={() => scroll(-1)}
            disabled={isStart}
          >
            <img
              className={styles['slider__button-icon']}
              src={arrowLeft}
              alt=""
            />
          </button>
          <button
            className={cn(
              styles.slider__button,
              styles['slider__button--next'],
            )}
            type="button"
            aria-label="Next item"
            onClick={() => scroll(1)}
            disabled={isEnd}
          >
            <img
              className={styles['slider__button-icon']}
              src={arrowRight}
              alt=""
            />
          </button>
        </div>
      </div>

      <div
        ref={itemsRef}
        className={styles.slider__items}
        onScroll={updateButtons}
      >
        {products.map(product => (
          <div key={product.id} className={styles.slider__item}>
            <ProductCard product={product} showDiscount={showDiscount} />
          </div>
        ))}
      </div>
    </section>
  );
};
