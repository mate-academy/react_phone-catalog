import { useRef, useState } from 'react';

import './MainSlider.scss';

const slides = [
  '/img/banner-phones.png',
  '/img/banner-tablets.png',
  '/img/banner-accessories.png',
];

export const MainSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const touchStartX = useRef<number | null>(null);

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) {
      return;
    }

    const touchEndX = event.changedTouches[0].clientX;
    const distance = touchEndX - touchStartX.current;

    if (Math.abs(distance) > 50) {
      if (distance > 0) {
        prevSlide();
      } else {
        nextSlide();
      }
    }

    touchStartX.current = null;
  };

  return (
    <section className="main-slider" aria-label="Store promotions">
      <ul className="main-slider__list">
        {/* PREVIOUS */}

        <li className="main-slider__arrow-item">
          <button
            className="input-slider"
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            ‹
          </button>
        </li>

        {/* BANNER */}

        <li
          className="main-slider__slide"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
          }}
        >
          <img
            src={slides[currentSlide]}
            alt={`Store promotion ${currentSlide + 1}`}
            draggable={false}
          />
        </li>

        {/* NEXT */}

        <li className="main-slider__arrow-item">
          <button
            className="input-slider"
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            ›
          </button>
        </li>
      </ul>

      {/* DOTS */}

      <div className="main-slider__dots">
        {slides.map((slide, index) => (
          <button
            key={slide}
            type="button"
            className={
              currentSlide === index
                ? 'main-slider__dot main-slider__dot--active'
                : 'main-slider__dot'
            }
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentSlide === index ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  );
};
