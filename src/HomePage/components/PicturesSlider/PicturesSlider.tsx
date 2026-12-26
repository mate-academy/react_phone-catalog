import { useEffect, useState } from 'react';
import styles from './PicturesSlider.module.scss';
import classNames from 'classnames';

const slides = [
  './img/banner-phones.png',
  './img/banner-tablets.png',
  './img/banner-accessories.png',
];

export const PicturesSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length); // Щоб після 3 слайду йшов 1
    }, 5000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length); // Щоб при натиску на 1 слайді йшов 3
  };

  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  return (
    <div className={styles.sliderPage}>
      <div className={styles.sliderContainer}>
        <button
          type="button"
          className={styles.arrowButton}
          aria-label="Previous slide"
          onClick={handlePrevSlide}
        >
          <img
            className={styles.arrowIcon}
            src="./img/icons/Arrow.svg"
            alt=""
          />
        </button>

        <div className={styles.slider}>
          <img
            className={styles.sliderImage}
            src={slides[currentSlide]}
            alt="Gadget`s slide"
          />
        </div>

        <button
          type="button"
          className={styles.arrowButton}
          aria-label="Next slide"
          onClick={handleNextSlide}
        >
          <img src="./img/icons/Arrow.svg" alt="" />
        </button>
      </div>

      <div className={styles.dots}>
        {slides.map((slide, index) => (
          <button
            key={slide}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            className={classNames(styles.dot, {
              [styles.activeDot]: index === currentSlide,
            })}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};
