import { useCallback, useEffect, useRef, useState } from 'react';

import { ProductCard } from '../ProductCard/ProductCard';
import type { Product } from '../../data/products';

import levo from '../../assets/Icons/levo.svg';
import pravo from '../../assets/Icons/pravo.svg';

import './ProductSlider.scss';

type Props = {
  title: string;
  products: Product[];
  className: string;
};

export const ProductSlider = ({ title, products, className }: Props) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);

  const updateButtons = useCallback(() => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    setCanGoPrev(slider.scrollLeft > 2);

    setCanGoNext(
      slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 2,
    );
  }, []);

  useEffect(() => {
    updateButtons();

    window.addEventListener('resize', updateButtons);

    return () => {
      window.removeEventListener('resize', updateButtons);
    };
  }, [products.length, updateButtons]);

  const scrollProducts = (direction: number) => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    const firstItem = slider.querySelector<HTMLElement>(
      '.product-slider__item',
    );

    if (!firstItem) {
      return;
    }

    const gap = parseFloat(window.getComputedStyle(slider).columnGap) || 16;

    const scrollAmount = firstItem.getBoundingClientRect().width + gap;

    slider.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section className={`${className} product-slider`}>
      <div className="new-models__header">
        <h2>{title}</h2>

        <ul className="new-models__arrows">
          <li>
            <button
              className="new-models__arrow"
              type="button"
              aria-label="Previous products"
              onClick={() => scrollProducts(-1)}
              disabled={!canGoPrev}
            >
              <img src={levo} alt="" />
            </button>
          </li>

          <li>
            <button
              className="new-models__arrow"
              type="button"
              aria-label="Next products"
              onClick={() => scrollProducts(1)}
              disabled={!canGoNext}
            >
              <img src={pravo} alt="" />
            </button>
          </li>
        </ul>
      </div>

      <div
        className="product-slider__track"
        ref={sliderRef}
        onScroll={updateButtons}
        role="region"
        aria-label={`${title} products`}
        tabIndex={0}
      >
        {products.map(product => (
          <div className="product-slider__item" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};
