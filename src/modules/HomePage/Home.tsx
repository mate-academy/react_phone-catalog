import { useEffect, useMemo, useState } from 'react';
import styles from './Home.module.scss';
import { HeroBanner } from './components/HeroBanner';
import { BannerItem } from '../../types/mainBanner';
import { ProductSlider } from '../shared/ProductSlider';
import { Skeleton } from '../shared/Skeleton';
import { Product } from '../../types/Product';
import {
  getBrandNewProducts,
  getHotPriceProducts,
  getCategories,
  getProducts,
} from '../../utils/products';
import { Category } from './components/Category/Category';
import { usePageTitle } from '../../utils/usePageTitle';

const mainBannerItems: BannerItem[] = [
  {
    img: 'img/main-banner/banner-1.jpg',
    imgMob: 'img/main-banner/banner-1-mob.jpg',
    title: 'Meet the latest phones',
    subtitle: 'Powerful, fast and ready for everything',
    url: '/phones',
  },
  {
    img: 'img/main-banner/banner-2.jpg',
    imgMob: 'img/main-banner/banner-2-mob.jpg',
    title: 'Tablets for work and play',
    subtitle: 'Big screens and all-day battery',
    url: '/tablets',
  },
  {
    img: 'img/main-banner/banner-3.jpg',
    imgMob: 'img/main-banner/banner-3-mob.jpg',
    title: 'Complete your setup',
    subtitle: 'Watches, earbuds and more',
    url: '/accessories',
  },
];

const MAX_SLIDES = 12;

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  usePageTitle();

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setIsLoading(false));
  }, []);

  const brandNewSlides = useMemo(
    () => getBrandNewProducts(products).slice(0, MAX_SLIDES),
    [products],
  );
  const hotPriceSlides = useMemo(
    () => getHotPriceProducts(products).slice(0, MAX_SLIDES),
    [products],
  );

  const categories = useMemo(() => getCategories(products), [products]);

  return (
    <div className={styles['home-page']}>
      <h1 className="hidden">Product Catalog</h1>

      <div className={styles['home-page-banner']}>
        <div className="text-h1">Welcome to Nice Gadgets store!</div>

        <HeroBanner items={mainBannerItems} />
      </div>

      <div className={styles['home-page-slider']}>
        <ProductSlider
          title="Brand new models"
          slides={brandNewSlides}
          isLoading={isLoading}
        />
      </div>

      <section className={styles['home-page-categories-section']}>
        <h2 className="text-h2">Shop by category</h2>

        <div className={styles['home-page-categories']} aria-busy={isLoading}>
          {isLoading &&
            Array.from({ length: 3 }, (_, i) => (
              <div key={i} className={styles['category-skeleton']}>
                <Skeleton className={styles['category-skeleton__img']} />
                <Skeleton className={styles['category-skeleton__title']} />
                <Skeleton className={styles['category-skeleton__text']} />
              </div>
            ))}

          {!isLoading &&
            categories.map(cat => <Category key={cat.name} category={cat} />)}
        </div>
      </section>

      <div className={styles['home-page-slider']}>
        <ProductSlider
          title="Hot prices"
          slides={hotPriceSlides}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};
