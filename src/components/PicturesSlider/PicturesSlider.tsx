import React, { useEffect, useState } from 'react';
import styles from './PicturesSlider.module.scss';

type SlideConfig = {
  src: string;
  mobileSrc?: string;
  fit?: 'cover' | 'contain';
  position?: string;
  scale?: number;
};

type Slide = string | SlideConfig;

type Props = {
  slides: Slide[];
  autoSlideMs?: number;
};

export const PicturesSlider: React.FC<Props> = ({
  slides,
  autoSlideMs = 5000,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  useEffect(() => {
    if (slides.length <= 1) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % slides.length);
    }, autoSlideMs);

    return () => window.clearInterval(timerId);
  }, [autoSlideMs, slides.length]);

  useEffect(() => {
    if (activeIndex > slides.length - 1) {
      setActiveIndex(0);
    }
  }, [activeIndex, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const activeSlide = slides[activeIndex];
  const activeSrc =
    typeof activeSlide === 'string' ? activeSlide : activeSlide.src;
  const activeMobileSrc =
    typeof activeSlide === 'string' ? undefined : activeSlide.mobileSrc;
  const activeFit =
    typeof activeSlide === 'string' ? 'cover' : activeSlide.fit || 'cover';
  const activePosition =
    typeof activeSlide === 'string'
      ? 'center'
      : activeSlide.position || 'center';
  const activeScale =
    typeof activeSlide === 'string' ? 1 : activeSlide.scale || 1;

  const prevSlide = () => {
    setActiveIndex(current => (current - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActiveIndex(current => (current + 1) % slides.length);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchEndX(null);
    setTouchStartX(event.touches[0].clientX);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchEndX(event.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) {
      return;
    }

    const delta = touchStartX - touchEndX;
    const threshold = 40;

    if (delta > threshold) {
      nextSlide();
    }

    if (delta < -threshold) {
      prevSlide();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  return (
    <section className={styles.hero}>
      <div className={styles.grid}>
        <button
          className={styles.arrow}
          type="button"
          aria-label="Previous"
          onClick={prevSlide}
        >
          ‹
        </button>

        <div
          className={styles.slide}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <picture>
            {activeMobileSrc && (
              <source media="(max-width: 639px)" srcSet={activeMobileSrc} />
            )}

            <img
              className={styles.slideImage}
              src={activeSrc}
              alt=""
              aria-hidden="true"
              style={{
                objectFit: activeFit,
                objectPosition: activePosition,
                transform: `scale(${activeScale})`,
              }}
            />
          </picture>
        </div>

        <button
          className={styles.arrow}
          type="button"
          aria-label="Next"
          onClick={nextSlide}
        >
          ›
        </button>
      </div>

      <div className={styles.dots} aria-label="Slider pagination">
        {slides.map((slide, index) => {
          const key = typeof slide === 'string' ? slide : slide.src;

          return (
            <button
              key={key}
              type="button"
              className={
                index === activeIndex
                  ? `${styles.dot} ${styles.dotActive}`
                  : styles.dot
              }
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </div>
    </section>
  );
};
