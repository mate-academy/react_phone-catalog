import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { Icon } from '../../../shared/components/Icon';
import { SLIDES } from './slides';
import styles from './PicturesSlider.module.scss';

const AUTOPLAY_DELAY = 5000;
const SWIPE_THRESHOLD = 50;

export const PicturesSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const slidesCount = SLIDES.length;

  const showNext = useCallback(() => {
    setActiveIndex(current => (current + 1) % slidesCount);
  }, [slidesCount]);

  const showPrev = useCallback(() => {
    setActiveIndex(current => (current - 1 + slidesCount) % slidesCount);
  }, [slidesCount]);

  useEffect(() => {
    const timerId = window.setTimeout(showNext, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timerId);
  }, [activeIndex, showNext]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) {
      return;
    }

    const distance = event.changedTouches[0].clientX - touchStartX.current;

    if (distance > SWIPE_THRESHOLD) {
      showPrev();
    }

    if (distance < -SWIPE_THRESHOLD) {
      showNext();
    }

    touchStartX.current = null;
  };

  return (
    <section className={styles.slider} aria-label="Promotions">
      <div className={styles.main}>
        <button
          type="button"
          className={styles.arrow}
          onClick={showPrev}
          aria-label="Previous slide"
        >
          <Icon name="arrowLeft" />
        </button>

        <div
          className={styles.viewport}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <ul
            className={styles.track}
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {SLIDES.map((slide, index) => (
              <li
                key={slide.id}
                className={classNames(styles.slide, styles[slide.theme])}
                aria-hidden={index !== activeIndex}
              >
                <div className={styles.info}>
                  <h3 className={styles.title}>{slide.title}</h3>
                  <p className={styles.subtitle}>{slide.subtitle}</p>
                  <Link
                    to={slide.link}
                    className={styles.orderLink}
                    tabIndex={index === activeIndex ? 0 : -1}
                  >
                    Order now
                  </Link>
                </div>

                <Link
                  to={slide.link}
                  className={styles.imageLink}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img src={slide.image} alt="" className={styles.image} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className={styles.arrow}
          onClick={showNext}
          aria-label="Next slide"
        >
          <Icon name="arrowRight" />
        </button>
      </div>

      <div className={styles.dashes}>
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={styles.dashButton}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === activeIndex}
          >
            <span
              className={classNames(styles.dash, {
                [styles.dashActive]: index === activeIndex,
              })}
            />
          </button>
        ))}
      </div>
    </section>
  );
};
