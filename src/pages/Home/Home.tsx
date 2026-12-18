import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { HomeProductsCarousel } from '../../components/DomCarousel/DomCarousel';

import type { Product, RawProduct } from '../../types/product';

import { load, normalizeProduct } from '../../utils/products';

const banners = [
  '/img/banner-phones.png',
  '/img/banner-tablets.png',
  '/img/banner-accessories.png',
];

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    load<RawProduct[]>('/api/products.json')
      .then(data => setProducts(data.map(normalizeProduct)))
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide(current => (current + 1) % banners.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const newest = useMemo(
    () =>
      [...products].sort((a, b) => (b.year || 0) - (a.year || 0)).slice(0, 8),
    [products],
  );

  const hot = useMemo(
    () =>
      [...products]
        .sort((a, b) => {
          const discountA = (a.fullPrice ?? a.price) - a.price;
          const discountB = (b.fullPrice ?? b.price) - b.price;

          return discountB - discountA;
        })
        .slice(0, 8),
    [products],
  );

  return (
    <main className="container home">
      <h1 className="visually-hidden">Product Catalog</h1>

      <h2 className="home-welcome">Welcome to Nice Gadgets store!</h2>

      <section className="hero">
        <button
          type="button"
          className="hero-prev"
          aria-label="Previous banner"
          onClick={() => setSlide(current => (current + 2) % banners.length)}
        >
          ‹
        </button>

        <img src={banners[slide]} alt="Featured collection" />

        <button
          type="button"
          className="hero-next"
          aria-label="Next banner"
          onClick={() => setSlide(current => (current + 1) % banners.length)}
        >
          ›
        </button>
      </section>

      <div className="dots">
        {banners.map((_, index) => (
          <button
            type="button"
            key={index}
            className={slide === index ? 'active' : ''}
            aria-label={`Show banner ${index + 1}`}
            aria-pressed={slide === index}
            onClick={() => setSlide(index)}
          />
        ))}
      </div>

      <HomeProductsCarousel title="Brand new models" products={newest} />

      <section className="categories">
        <h2>Shop by category</h2>

        <div>
          {[
            ['Phones', 'phones', 'MobilePhone.png'],
            ['Tablets', 'tablets', 'category-tablets.png'],
            ['Accessories', 'accessories', 'category-accessories.png'],
          ].map(([label, url, img]) => (
            <Link
              to={`/${url}`}
              key={url}
              className={`category-card category-card--${url}`}
            >
              <div className="category-card__image">
                <img src={`/img/${img}`} alt={label} />
              </div>

              <h3>{label}</h3>

              <span>
                {products.filter(product => product.category === url).length}
                {' models'}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <HomeProductsCarousel title="Hot prices" products={hot} />
    </main>
  );
};
