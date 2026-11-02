import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import styles from './PicturesSlider.module.scss';

const SWIPE_THRESHOLD = 50;
const SLIDES = [
  {
    src: 'img/slider-banner/banner-smartphones-text.png',
    src2x: 'img/slider-banner/banner-smartphones-text@2x.png',
    alt: 'Next-gen smartphones. Shop phones',
    to: '/phones',
  },
  {
    src: 'img/slider-banner/banner-tablets-text.png',
    src2x: 'img/slider-banner/banner-tablets-text@2x.png',
    alt: 'Tablets for work and play. Explore tablets',
    to: '/tablets',
  },
  {
    src: 'img/slider-banner/banner-accessories-text.png',
    src2x: 'img/slider-banner/banner-accessories-text@2x.png',
    alt: 'Gear up your everyday tech. Shop accessories',
    to: '/accessories',
  },
];

function getNextSlideId(current: number) {
  return current === SLIDES.length - 1 ? 0 : current + 1;
}

export const PicturesSlider: React.FC = () => {
  const [slideId, setSlideId] = useState(0);
  const touchStartX = useRef(0);

  const handleNext = () => {
    setSlideId(getNextSlideId);
  };

  const handlePrev = () => {
    setSlideId(current => (current === 0 ? SLIDES.length - 1 : current - 1));
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const touchEndX = event.changedTouches[0].clientX;
    const distance = touchStartX.current - touchEndX;

    if (distance > SWIPE_THRESHOLD) {
      handleNext();
    } else if (distance < -SWIPE_THRESHOLD) {
      handlePrev();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideId(getNextSlideId);
    }, 5000);

    return () => clearTimeout(timer);
  }, [slideId]);

  return (
    <section className={styles.slider}>
      <div className={styles.main}>
        <button
          type="button"
          className={styles.arrow}
          aria-label="Previous slide"
          onClick={handlePrev}
        >
          <i className="fa-solid fa-chevron-left" />
        </button>

        <div
          className={styles.viewport}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={styles.track}
            style={{ transform: `translateX(-${slideId * 100}%)` }}
          >
            {SLIDES.map(slide => (
              <Link key={slide.src} to={slide.to} className={styles.slide}>
                <img
                  src={`${import.meta.env.BASE_URL}${slide.src}`}
                  srcSet={`${import.meta.env.BASE_URL}${slide.src2x} 2x`}
                  alt={slide.alt}
                  className={styles.slideImg}
                />
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={styles.arrow}
          aria-label="Next slide"
          onClick={handleNext}
        >
          <i className="fa-solid fa-chevron-right" />
        </button>
      </div>

      <div className={styles.dots}>
        {SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            className={classNames(styles.dot, {
              [styles.dotActive]: index === slideId,
            })}
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setSlideId(index)}
          />
        ))}
      </div>
    </section>
  );
};
