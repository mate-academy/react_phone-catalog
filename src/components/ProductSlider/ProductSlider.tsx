import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/swiper.css';
import style from './ProductSlider.module.scss';
import { Product } from '../../types/Product';
import { ProductCard } from '../ProductCard';

type Props = {
  title: string;
  products: Product[];
  showDiscount?: boolean;
};

export const ProductSlider: React.FC<Props> = ({
  title,
  products,
  showDiscount = true,
}) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncBounds = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <>
      <header className={style.header}>
        <h2 className={style.header__title}>{title}</h2>
        <div className={style.actions}>
          <button
            type="button"
            className={style.actions__button}
            aria-label="Previous slide"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isBeginning}
          >
            <img
              src="./img/ArrowUp.png"
              alt=""
              className={`${style.actions__arrow} ${style['actions__arrow--left']}`}
            />
          </button>
          <button
            type="button"
            className={style.actions__button}
            aria-label="Next slide"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isEnd}
          >
            <img
              src="./img/ArrowUp.png"
              alt=""
              className={`${style.actions__arrow} ${style['actions__arrow--right']}`}
            />
          </button>
        </div>
      </header>
      <section className={style.slider}>
        <Swiper
          spaceBetween={16}
          slidesPerView="auto"
          onSwiper={swiper => {
            swiperRef.current = swiper;
            syncBounds(swiper);
          }}
          onSlideChange={syncBounds}
          onResize={syncBounds}
        >
          {products.map(product => (
            <SwiperSlide key={product.id} className={style.slide}>
              <ProductCard product={product} showDiscount={showDiscount} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
};
