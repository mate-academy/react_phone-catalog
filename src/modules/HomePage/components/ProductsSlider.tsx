import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../../components/Icon';
import { ProductCard } from '../../../components/ProductCard';
import { Product } from '../../../types';
import styles from './ProductsSlider.module.scss';

interface ProductsSliderProps {
  title: string;
  subtitle?: string;
  products: Product[];
  showDiscount?: boolean;
  seeAllLink?: string;
}

export const ProductsSlider = ({
  title,
  subtitle,
  products,
  showDiscount = true,
  seeAllLink,
}: ProductsSliderProps) => {
  const listRef = useRef<HTMLUListElement | null>(null);
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);

  const updateControls = useCallback(() => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    setCanGoPrev(list.scrollLeft > 1);
    setCanGoNext(list.scrollLeft < list.scrollWidth - list.clientWidth - 1);
  }, []);

  useEffect(() => {
    updateControls();
    window.addEventListener('resize', updateControls);

    return () => window.removeEventListener('resize', updateControls);
  }, [products, updateControls]);

  const handleSlide = (direction: number) => {
    const list = listRef.current;

    list?.scrollBy({
      left: direction * list.clientWidth * 0.85,
      behavior: 'smooth',
    });
  };

  const headingId = `slider-${title.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <div>
          <h2 id={headingId}>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className={styles.side}>
          {seeAllLink && (
            <Link to={seeAllLink} className={`link-arrow ${styles.all}`}>
              See all <Icon name="chevron-right" size={14} />
            </Link>
          )}
          <div className={styles.buttons}>
            <button
              type="button"
              onClick={() => handleSlide(-1)}
              disabled={!canGoPrev}
              aria-label={`Previous ${title}`}
            >
              <Icon name="chevron-left" size={18} />
            </button>
            <button
              type="button"
              onClick={() => handleSlide(1)}
              disabled={!canGoNext}
              aria-label={`Next ${title}`}
            >
              <Icon name="chevron-right" size={18} />
            </button>
          </div>
        </div>
      </div>
      <ul ref={listRef} className={styles.list} onScroll={updateControls}>
        {products.map(product => (
          <li key={product.itemId} className={styles.item}>
            <ProductCard product={product} showDiscount={showDiscount} />
          </li>
        ))}
      </ul>
    </section>
  );
};
