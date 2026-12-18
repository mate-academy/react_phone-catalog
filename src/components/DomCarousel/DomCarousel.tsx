import { useEffect, useRef, useState } from 'react';

import { ProductsList } from '../ProductsList/ProductsList';

import type { Product } from '../../types/product';

type Props = {
  title: string;
  products: Product[];
};

export const HomeProductsCarousel = ({ title, products }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const updateScrollButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;

      setCanScrollLeft(track.scrollLeft > 1);
      setCanScrollRight(track.scrollLeft < maxScroll - 1);
    };

    updateScrollButtons();

    track.addEventListener('scroll', updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      track.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [products.length]);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>('.product-card');

    if (!track || !card) {
      return;
    }

    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 16),
      behavior: 'smooth',
    });
  };

  return (
    <section className="home-products-section">
      <div className="home-products-heading">
        <h2>{title}</h2>

        <div className="home-products-controls">
          <button
            type="button"
            aria-label={`Previous ${title}`}
            disabled={!canScrollLeft}
            onClick={() => scroll(-1)}
          >
            ‹
          </button>

          <button
            type="button"
            aria-label={`Next ${title}`}
            disabled={!canScrollRight}
            onClick={() => scroll(1)}
          >
            ›
          </button>
        </div>
      </div>

      <div className="home-products-track" ref={trackRef}>
        <ProductsList products={products} />
      </div>
    </section>
  );
};
