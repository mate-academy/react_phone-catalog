import { Product } from '../../types/Product';
import { ProductCard } from '../ProductCard';
import styles from './ProductsSlider.module.scss';
import { useEffect, useRef, useState } from 'react';

type Props = {
  title: string;
  products: Product[];
  showFullPrice?: boolean;
};

export const ProductsSlider = ({
  title,
  products,
  showFullPrice = true,
}: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const updateControls = () => {
      setCanScrollLeft(track.scrollLeft > 1);
      setCanScrollRight(
        track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      );
    };

    updateControls();

    track.addEventListener('scroll', updateControls);

    const observer = new ResizeObserver(updateControls);

    observer.observe(track);

    return () => {
      track.removeEventListener('scroll', updateControls);
      observer.disconnect();
    };
  }, [products]);

  const scrollProducts = (direction: number) => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild;

    if (!track || !firstCard) {
      return;
    }

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = parseFloat(window.getComputedStyle(track).columnGap);

    track.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <section className={styles.slider}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.controls}>
          <button
            type="button"
            aria-label={`Previous products in ${title}`}
            onClick={() => scrollProducts(-1)}
            disabled={!canScrollLeft}
          >
            <img
              src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
              alt=""
              width={16}
              height={16}
              className={styles.previousIcon}
            />
          </button>

          <button
            type="button"
            aria-label={`Next products in ${title}`}
            onClick={() => scrollProducts(1)}
            disabled={!canScrollRight}
          >
            <img
              src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
              alt=""
              width={16}
              height={16}
            />
          </button>
        </div>
      </div>

      <div className={styles.track} ref={trackRef}>
        {products.map(product => (
          <ProductCard
            key={product.itemId}
            product={product}
            showFullPrice={showFullPrice}
          />
        ))}
      </div>
    </section>
  );
};
