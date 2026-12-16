import { useId, useRef, useState } from 'react';

import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';

import type { Product } from '@shared/types';
import { ProductCard } from '../ProductCard';
import styles from './ProductsSlider.module.scss';

interface ProductsSliderProps {
  title: string;
  products: Product[];
  showDiscount?: boolean;
}

export const ProductsSlider: React.FC<ProductsSliderProps> = ({
  title,
  products,
  showDiscount = false,
}) => {
  const [navigation, setNavigation] = useState({
    isBeginning: true,
    isEnd: false,
  });

  const SLIDES_GAP = 16;

  const titleId = useId();

  const swiperRef = useRef<SwiperType | null>(null);

  const updateNavigation = (swiper: SwiperType) => {
    setNavigation({
      isBeginning: swiper.isLocked || swiper.isBeginning,
      isEnd: swiper.isLocked || swiper.isEnd,
    });
  };

  return (
    <section className={styles.productsSlider} aria-labelledby={titleId}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>

        <div className={styles.navigation}>
          <button
            type="button"
            className={styles.navigationButton}
            aria-label="Previous products"
            disabled={navigation.isBeginning}
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <svg className={styles.navigationIcon} aria-hidden="true">
              <use
                href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-left`}
              />
            </svg>
          </button>

          <button
            type="button"
            className={styles.navigationButton}
            aria-label="Next products"
            disabled={navigation.isEnd}
            onClick={() => swiperRef.current?.slideNext()}
          >
            <svg className={styles.navigationIcon} aria-hidden="true">
              <use
                href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-right`}
              />
            </svg>
          </button>
        </div>
      </div>

      <Swiper
        slidesPerView="auto"
        spaceBetween={SLIDES_GAP}
        watchOverflow
        className={styles.slider}
        onSwiper={swiper => {
          swiperRef.current = swiper;
          updateNavigation(swiper);
        }}
        onSlideChange={updateNavigation}
        onReachBeginning={updateNavigation}
        onReachEnd={updateNavigation}
        onFromEdge={updateNavigation}
        onLock={updateNavigation}
        onUnlock={updateNavigation}
        onResize={updateNavigation}
        onUpdate={updateNavigation}
      >
        {products.map(product => (
          <SwiperSlide key={product.id} className={styles.slide}>
            <ProductCard product={product} showDiscount={showDiscount} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};
