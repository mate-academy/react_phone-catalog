import classNames from 'classnames';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
// @ts-expect-error Swiper's CSS subpath isn't resolved by the current TypeScript moduleResolution.
import 'swiper/css';
import styles from './SectionWithSlider.module.scss';
import { useState } from 'react';
import type { Product } from '../../../../types/types';
import { ProductCard } from '../../../shared/components/ProductCard';

type Props = {
  title: string;
  products: Product[];
};

export function SectionWithSlider({ title, products }: Props) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handleSlideChange = (swiperInner: SwiperType) => {
    setIsBeginning(swiperInner.isBeginning);
    setIsEnd(swiperInner.isEnd);
  };

  return (
    <section className={styles['product-slider']}>
      <div className="container">
        <div className={styles['product-slider__top']}>
          <h2 className={styles['product-slider__title']}>{title}</h2>
          <div className={styles['product-slider__buttons']}>
            <button
              className={classNames(styles['product-slider__button'], {
                [styles['product-slider__button--disabled']]: isBeginning,
              })}
              onClick={() => swiper?.slidePrev()}
              disabled={isBeginning}
            >
              <LuChevronLeft />
            </button>

            <button
              className={classNames(styles['product-slider__button'], {
                [styles['product-slider__button--disabled']]: isEnd,
              })}
              onClick={() => swiper?.slideNext()}
              disabled={isEnd}
            >
              <LuChevronRight />
            </button>
          </div>
        </div>

        <Swiper
          className={styles['product-slider__wrapper']}
          onSwiper={setSwiper}
          onSlideChange={handleSlideChange}
          spaceBetween={16}
          breakpoints={{
            0: {
              slidesPerView: 1.5,
            },
            640: {
              slidesPerView: 2.5,
            },
            1200: {
              slidesPerView: 4,
            },
          }}
        >
          {products.map(product => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} isCompact />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
