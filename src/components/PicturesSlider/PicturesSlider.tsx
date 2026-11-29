import { useState, useEffect } from 'react';

import styles from './PicturesSlider.module.scss';
import classNames from 'classnames';

import { BASE_URL } from '../../constants/config';

interface Slide {
  image: string;
  alt: string;
}

const slides: Slide[] = [
  {
    image: `${BASE_URL}img/banner-phones.png`,
    alt: 'Phones',
  },
  {
    image: `${BASE_URL}img/banner-tablets.png`,
    alt: 'Tablets',
  },
  {
    image: `${BASE_URL}img/banner-accessories.png`,
    alt: 'Accessories',
  },
];

const AUTO_SLIDE_DELAY = 5000;

export const PicturesSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePreviousSlide = () => {
    setCurrentSlide(current =>
      current === 0 ? slides.length - 1 : current - 1,
    );
  };

  const handleNextSlide = () => {
    setCurrentSlide(current => (current + 1) % slides.length);
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentSlide(current => (current + 1) % slides.length);
    }, AUTO_SLIDE_DELAY);

    return () => {
      clearInterval(intervalId);
    };
  }, [currentSlide]);

  return (
    <div className={styles.container}>
      <div className={styles.slider}>
        <button
          type="button"
          className={styles.arrow}
          aria-label="Previous slide"
          onClick={handlePreviousSlide}
        >
          <img src={`${BASE_URL}img/icons/arrow-left.svg`} alt="" />
        </button>

        <div className={styles.picture}>
          <div
            className={styles.track}
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map(slide => (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.alt}
                className={styles.image}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          className={styles.arrow}
          aria-label="Next slide"
          onClick={handleNextSlide}
        >
          <img src={`${BASE_URL}img/icons/arrow-right.svg`} alt="" />
        </button>
      </div>

      <div className={styles.indicators}>
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={classNames(styles.indicator, {
              [styles.indicatorActive]: index === currentSlide,
            })}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};
