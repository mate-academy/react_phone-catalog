import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
// @ts-expect-error Swiper's CSS subpath isn't resolved by the current TypeScript moduleResolution.
import 'swiper/css';
import './Hero.scss';

type Slide = {
  id: number;
  image: string;
  link: string;
  imageMobile: string;
};

const slides: Slide[] = [
  {
    id: 1,
    image: '/img/banners/banner-1.png',
    imageMobile: '/img/banners/banner-mobile1.png',
    link: '/phones',
  },
  {
    id: 2,
    image: '/img/banners/banner-2.png',
    imageMobile: '/img/banners/banner-mobile2.png',
    link: '/tablets',
  },
  {
    id: 3,
    image: '/img/banners/banner-3.png',
    imageMobile: '/img/banners/banner-mobile3.png',
    link: '/accessories',
  },
];

export function Hero() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  return (
    <section className="hero">
      <div className="hero container">
        <h1 className="hero__title">Welcome to Nice Gadgets store!</h1>

        <div className="hero__banner">
          <button
            type="button"
            className="hero__arrow hero__arrow--prev"
            onClick={() => swiper?.slidePrev()}
          >
            <LuChevronLeft />
          </button>

          <Swiper
            className="hero__viewport"
            loop
            onSwiper={setSwiper}
            onSlideChange={({ realIndex }) => setCurrentSlideIndex(realIndex)}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                <Link
                  to={slide.link}
                  className="hero__slide"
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
            className="hero__arrow hero__arrow--next"
            onClick={() => swiper?.slideNext()}
          >
            <LuChevronRight />
          </button>
        </div>

        <div className="hero__dots">
          {slides.map((slide, index) => (
            <button
              onClick={() => swiper?.slideToLoop(index)}
              type="button"
              className={`hero__dot ${index === currentSlideIndex ? 'hero__dot--active' : ''}`}
              key={slide.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
