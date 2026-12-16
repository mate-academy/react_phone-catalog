import { useState } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/thumbs';

import s from './ProductGallery.module.scss';

const TABLET_BREAKPOINT = 640;
const THUMBS_PER_VIEW = 5;
const THUMBS_GAP = 8;

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export const ProductGallery = ({
  images,
  productName,
}: ProductGalleryProps) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <div className={s.gallery}>
      <Swiper
        className={s.mainSlider}
        modules={[Thumbs]}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        slidesPerView={1}
      >
        {images.map((image, index) => (
          <SwiperSlide key={image} className={s.mainSlide}>
            <img
              className={s.mainImage}
              src={`${import.meta.env.BASE_URL}${image}`}
              alt={`${productName} — view ${index + 1}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={s.thumbs}>
        <Swiper
          className={s.thumbsSlider}
          modules={[Thumbs]}
          onSwiper={setThumbsSwiper}
          watchSlidesProgress
          direction="horizontal"
          slidesPerView={THUMBS_PER_VIEW}
          centerInsufficientSlides
          spaceBetween={THUMBS_GAP}
          breakpoints={{
            [TABLET_BREAKPOINT]: {
              direction: 'vertical',
              slidesPerView: 'auto',
              centerInsufficientSlides: false,
            },
          }}
        >
          {images.map(image => (
            <SwiperSlide key={image} className={s.thumbSlide}>
              <img
                className={s.thumbImage}
                src={`${import.meta.env.BASE_URL}${image}`}
                alt=""
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
