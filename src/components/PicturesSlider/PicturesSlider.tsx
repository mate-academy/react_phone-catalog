import React, { useState } from 'react';
import classNames from 'classnames';
import styles from './PicturesSlider.module.scss';

const SLIDES = [
  { src: 'img/banner-phones.png', alt: 'Phones' },
  { src: 'img/banner-tablets.png', alt: 'Tablets' },
  { src: 'img/banner-accessories.png', alt: 'Accessories' },
];

export const PicturesSlider: React.FC = () => {
  const [slideId, setSlideId] = useState(0);

  const handlePrev = () => {
    // TODO: show the previous slide (after the first one goes the last one)
  };

  const handleNext = () => {
    // TODO: show the next slide (after the last one goes the first one)
  };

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

        <div className={styles.viewport}>
          <div
            className={styles.track}
            style={{ transform: `translateX(-${slideId * 100}%)` }}
          >
            {SLIDES.map(slide => (
              <img
                key={slide.src}
                src={`${import.meta.env.BASE_URL}${slide.src}`}
                alt={slide.alt}
                className={styles.slide}
              />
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
