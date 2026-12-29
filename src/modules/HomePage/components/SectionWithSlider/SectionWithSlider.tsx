import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
// @ts-expect-error Swiper's CSS subpath isn't resolved by the current TypeScript moduleResolution.
import 'swiper/css';
import './SectionWithSlider.scss';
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
    <section className="product-slider">
      <div className="container">
        <div className="product-slider__top">
          <h2 className="product-slider__title">{title}</h2>
          <div className="product-slider__buttons">
            <button
              className={`product-slider__button ${
                isBeginning ? 'product-slider__button--disabled' : ''
              }`}
              onClick={() => swiper?.slidePrev()}
              disabled={isBeginning}
            >
              <LuChevronLeft />
            </button>

            <button
              className={`product-slider__button ${
                isEnd ? 'product-slider__button--disabled' : ''
              }`}
              onClick={() => swiper?.slideNext()}
              disabled={isEnd}
            >
              <LuChevronRight />
            </button>
          </div>
        </div>

        <Swiper
          className="product-slider__wrapper"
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
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
