import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Autoplay } from 'swiper/modules';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
// @ts-expect-error Swiper's CSS subpath isn't resolved by the current TypeScript moduleResolution.
import 'swiper/css';
import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './Hero.module.scss';

type Slide = {
  id: number;
  image: string;
  link: string;
  imageMobile: string;
};

const slides: Slide[] = [
  {
    id: 1,
    image: getAssetUrl('img/banners/banner-1.png'),
    imageMobile: getAssetUrl('img/banners/banner-mobile1.png'),
    link: '/phones',
  },
  {
    id: 2,
    image: getAssetUrl('img/banners/banner-2.png'),
    imageMobile: getAssetUrl('img/banners/banner-mobile2.png'),
    link: '/tablets',
  },
  {
    id: 3,
    image: getAssetUrl('img/banners/banner-3.png'),
    imageMobile: getAssetUrl('img/banners/banner-mobile3.png'),
    link: '/accessories',
  },
];

export function Hero() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  return (
    <section className={styles.hero}>
      <div className={`${styles.hero} container`}>
        <h2 className={styles.hero__title}>Welcome to Nice Gadgets store!</h2>

        <div className={styles.hero__banner}>
          <button
            type="button"
            className={styles.hero__arrow}
            onClick={() => swiper?.slidePrev()}
          >
            <LuChevronLeft />
          </button>

          <Swiper
            className={styles.hero__viewport}
            modules={[Autoplay]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            onSwiper={setSwiper}
            onSlideChange={({ realIndex }) => setCurrentSlideIndex(realIndex)}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                <Link
                  to={slide.link}
                  className={styles.hero__slide}
                  tabIndex={index === currentSlideIndex ? 0 : -1}
                  aria-hidden={index !== currentSlideIndex}
                >
                  <picture>
                    <source
                      media="(max-width: 640px)"
                      srcSet={slide.imageMobile}
                    />
                    <img src={slide.image} alt="" />
                  </picture>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            className={styles.hero__arrow}
            onClick={() => swiper?.slideNext()}
          >
            <LuChevronRight />
          </button>
        </div>

        <div className={styles.hero__dots}>
          {slides.map((slide, index) => (
            <button
              onClick={() => swiper?.slideToLoop(index)}
              type="button"
              className={classNames(styles.hero__dot, {
                [styles['hero__dot--active']]: index === currentSlideIndex,
              })}
              key={slide.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
