import { Link } from 'react-router-dom';
import styles from './BannerSlider.module.scss';
import { useRef, useState, useEffect } from 'react';
import type { TouchEvent } from 'react';

const slides = [
  {
    image: 'home-banner.png',
    mobileImage: 'home-banner-mobile.png',
    link: '/phones',
    alt: 'Discover iPhone 14 Pro',
  },
  {
    image: 'banner-tablets.png',
    mobileImage: 'home-mobile-tablets.png',
    link: '/tablets',
    alt: 'Explore tablets',
  },
  {
    image: 'banner-accessories.png',
    mobileImage: 'home-mobile-accessories.png',
    link: '/accessories',
    alt: 'Explore accessories',
  },
];

export const BannerSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const wasSwiped = useRef(false);

  const activeSlide = slides[activeIndex];

  const showNextSlide = () => {
    setActiveIndex(current => (current + 1) % slides.length);
  };

  const showPreviousSlide = () => {
    setActiveIndex(current => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleTouchStart = (event: TouchEvent<HTMLAnchorElement>) => {
    const touch = event.touches[0];

    wasSwiped.current = false;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLAnchorElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];

    touchStart.current = null;

    if (!start || !touch) {
      return;
    }

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    wasSwiped.current = true;

    if (deltaX < 0) {
      showNextSlide();
    } else {
      showPreviousSlide();
    }
  };

  return (
    <div className={styles.slider}>
      <button
        type="button"
        className={styles.arrow}
        aria-label="Previous slide"
        onClick={showPreviousSlide}
      >
        <img
          src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
          alt=""
          width={16}
          height={16}
          className={styles.previousIcon}
        />
      </button>

      <Link
        to={activeSlide.link}
        className={styles.banner}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
          wasSwiped.current = false;
        }}
        onClick={event => {
          if (wasSwiped.current) {
            event.preventDefault();
            wasSwiped.current = false;
          }
        }}
      >
        <picture>
          <source
            media="(max-width: 639px)"
            srcSet={`${import.meta.env.BASE_URL}img/${activeSlide.mobileImage}`}
          />

          <img
            src={`${import.meta.env.BASE_URL}img/${activeSlide.image}`}
            alt={activeSlide.alt}
            className={styles.image}
          />
        </picture>
      </Link>

      <button
        type="button"
        className={styles.arrow}
        aria-label="Next slide"
        onClick={showNextSlide}
      >
        <img
          src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
          alt=""
          width={16}
          height={16}
        />
      </button>
      <div className={styles.dots}>
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={styles.dot}
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            <span />
          </button>
        ))}
      </div>
    </div>
  );
};
