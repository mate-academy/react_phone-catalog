import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import cn from 'classnames';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/swiper.css';
import style from './PicturesSlider.module.scss';

const BANNERS_DATA = [
  { to: '/phones', image: './img/banner-phones.png', category: 'phones' },
  { to: '/tablets', image: './img/banner-tablets.png', category: 'tablets' },
  {
    to: '/accessories',
    image: './img/banner-accessories.png',
    category: 'accessories',
  },
];

const ARROW_IMG_URL = './img/ArrowUp.png';

export const PicturesSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  return (
    <section className={style.slider}>
      <div className={style.slider__main}>
        <button
          className={`${style.slider__button} ${style['slider__button--prev']}`}
          type="button"
          onClick={handlePrev}
        >
          <img
            src={ARROW_IMG_URL}
            alt="Previous slide"
            className={style.slider__icon}
          />
        </button>

        <div className={style.slider__viewport}>
          <Swiper
            className={style.slider__swiper}
            modules={[Autoplay]}
            loop
            speed={500}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            onSwiper={swiper => {
              swiperRef.current = swiper;
            }}
            onSlideChange={swiper => setActiveIndex(swiper.realIndex)}
          >
            {BANNERS_DATA.map(banner => (
              <SwiperSlide
                key={banner.category}
                className={style.slider__slide}
              >
                <Link to={banner.to} className={style.slider__banner}>
                  <img
                    src={banner.image}
                    alt="Banner"
                    className={style.slider__img}
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <button
          className={`${style.slider__button} ${style['slider__button--next']}`}
          type="button"
          onClick={handleNext}
        >
          <img
            src={ARROW_IMG_URL}
            alt="Next slide"
            className={style.slider__icon}
          />
        </button>
      </div>

      <div className={style.slider__dots}>
        <div className={style.container}>
          {BANNERS_DATA.map((banner, index) => (
            <button
              key={banner.category}
              type="button"
              aria-label={`Slide ${index + 1}`}
              onClick={() => swiperRef.current?.slideToLoop(index)}
              className={cn(style.slider__dot, {
                [style['slider__dot--active']]: index === activeIndex,
              })}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
