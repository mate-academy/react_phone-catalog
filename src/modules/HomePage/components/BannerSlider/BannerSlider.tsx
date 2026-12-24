import styles from './BannerSlider.module.scss';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

type BannerSlide = {
  id: string;
  imageMobile: string;
  imageDesktop: string;
  alt: string;
  productHref: string; // наприклад: '/phones/apple-iphone-14-pro-128gb-spaceblack'
  ctaLabel?: string;
};

type Props = {
  slides: BannerSlide[];
};

export const BannerSlider = ({ slides }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const clampIndex = (index: number) => {
    if (slides.length === 0) {
      return 0;
    }

    return Math.max(0, Math.min(slides.length - 1, index));
  };

  const handleScroll = () => {
    const track = trackRef.current;

    if (!track || slides.length === 0) {
      return;
    }

    const slideWidth = track.scrollWidth / slides.length;
    const nextIndex = clampIndex(Math.round(track.scrollLeft / slideWidth));

    setActiveIndex(nextIndex);
  };

  const goToSlide = (index: number) => {
    const track = trackRef.current;

    if (!track || slides.length === 0) {
      return;
    }

    const targetIndex = clampIndex(index);
    const slideWidth = track.scrollWidth / slides.length;

    track.scrollTo({
      left: targetIndex * slideWidth,
      behavior: 'smooth',
    });
    setActiveIndex(targetIndex);
  };

  useEffect(() => {
    if (slides.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex(prevIndex => {
        const nextIndex = prevIndex === slides.length - 1 ? 0 : prevIndex + 1;
        const track = trackRef.current;

        if (track) {
          const slideWidth = track.scrollWidth / slides.length;

          track.scrollTo({
            left: nextIndex * slideWidth,
            behavior: 'smooth',
          });
        }

        return nextIndex;
      });
    }, 5000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [slides.length]);

  const handlePrev = () => {
    const prevIndex = activeIndex === 0 ? slides.length - 1 : activeIndex - 1;

    goToSlide(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = activeIndex === slides.length - 1 ? 0 : activeIndex + 1;

    goToSlide(nextIndex);
  };

  return (
    <section className={styles.hero}>
      <div className={styles.hero__slider}>
        <div className={styles.hero__viewport}>
          <button
            type="button"
            aria-label="Previous slide"
            className={`${styles.hero__nav} ${styles['hero__nav--prev']}`}
            onClick={handlePrev}
          >
            &lsaquo;
          </button>

          <div
            ref={trackRef}
            className={styles.hero__track}
            onScroll={handleScroll}
          >
            {slides.map(slide => (
              <div key={slide.id} className={styles.hero__slide}>
                <Link
                  to={slide.productHref}
                  className={styles.hero__link}
                  aria-label={`Order ${slide.alt}`}
                >
                  <picture>
                    <source
                      media="(min-width: 640px)"
                      srcSet={slide.imageDesktop}
                    />
                    <img
                      src={slide.imageMobile}
                      alt={slide.alt}
                      className={styles.hero__image}
                    />
                  </picture>
                  <span className={styles.hero__cta}>
                    {slide.ctaLabel ?? 'Order now'}
                  </span>
                </Link>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next slide"
            className={`${styles.hero__nav} ${styles['hero__nav--next']}`}
            onClick={handleNext}
          >
            &rsaquo;
          </button>
        </div>

        <div className={styles.hero__dots}>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              className={`${styles.hero__dot} ${
                index === activeIndex ? styles['hero__dot--active'] : ''
              }`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
