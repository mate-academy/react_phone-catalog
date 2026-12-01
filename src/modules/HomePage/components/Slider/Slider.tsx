import styles from './Slider.module.scss';
// import { useCallback, useEffect, useState } from 'react';

import { useCallback, useState } from 'react';

import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { slides } from './slides';

export const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(2);

  const slide = slides[currentSlide];

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => {
      if (prev === slides.length - 1) {
        return 0;
      }

      return prev + 1;
    });
  }, []);

  const previousSlide = () => {
    setCurrentSlide(prev => {
      if (prev === 0) {
        return slides.length - 1;
      }

      return prev - 1;
    });
  };

  // useEffect(() => {
  //   const intervalId = setInterval(() => {
  //     nextSlide();
  //   }, 5000);

  //   return () => clearInterval(intervalId);
  // }, [currentSlide, nextSlide]);

  const scrollToCategories = () => {
    document.getElementById('categories')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className={styles.container}>
        <button className={styles.button} onClick={previousSlide}>
          <div className={styles.icon_arrow}></div>
        </button>

        <Link
          className={classNames(
            styles.banner_link,
            styles[`banner_${slide.classKey}`],
          )}
          to={slide.path}
          onClick={event => {
            if (currentSlide !== 0) {
              return;
            }

            event.preventDefault();
            scrollToCategories();
          }}
        >
          <div className={styles[`banner_${slide.textContainerClassKey}`]}>
            <div className={styles[`banner_${slide.title.classKey}`]}>
              {slide.title.text}
            </div>

            <div className={styles[`banner_${slide.subtitle.classKey}`]}>
              {slide.subtitle.text}
            </div>

            <div className={styles[`banner_${slide.button.classKey}`]}>
              {slide.button.text}
            </div>
          </div>

          <picture className={styles[`banner_${slide.imageContainerClassKey}`]}>
            <source
              media="(min-width: 640px)"
              srcSet={
                'pathDesktop' in slide.image
                  ? slide.image.pathDesktop
                  : undefined
              }
            />

            <img
              src={
                'pathMobile' in slide.image ? slide.image.pathMobile : undefined
              }
              alt={slide.image.alt}
              className={styles[`banner_${slide.image.classKey}`]}
            />
          </picture>
        </Link>

        <button className={styles.button} onClick={nextSlide}>
          <div className={`${styles.icon_arrow} ${styles.icon_arrow_r}`}></div>
        </button>
      </div>

      <div className={styles.indicators_wrapper}>
        {slides.map((item, index) => (
          <button
            className={styles.indicator_button}
            key={item.id}
            onClick={() => setCurrentSlide(index)}
          >
            <div
              className={classNames(styles.indicator, {
                [styles.indicator_active]: index === currentSlide,
              })}
            ></div>
          </button>
        ))}
      </div>
    </>
  );
};
