import React, { useEffect, useState } from 'react';
import { getProducts } from '../api/products';
import { PicturesSlider } from '../components/PicturesSlider';
import { PageTitle } from '../components/PageTitle';
import { ProductsSlider } from '../components/ProductsSlider';
import { ShopByCategory } from '../components/ShopByCategory';
import type { Product } from '../types/Product';
import { publicAsset } from '../publicAsset';
import styles from './HomePage.module.scss';

const HERO_SLIDES = [
  {
    src: publicAsset('img/banner-slider.png'),
    mobileSrc: publicAsset('img/banner-slider-mobile.png'),
    fit: 'contain' as const,
    position: 'center',
  },
  { src: publicAsset('img/banner-phones.png'), fit: 'cover' as const },
  { src: publicAsset('img/banner-tablets.png'), fit: 'cover' as const },
];

export const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(data => {
        if (!isMounted) {
          return;
        }

        setProducts(data);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setHasError(true);
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }

        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [reloadKey]);

  const phonesCount = products.filter(
    product => product.category === 'phones',
  ).length;
  const tabletsCount = products.filter(
    product => product.category === 'tablets',
  ).length;
  const accessoriesCount = products.filter(
    product => product.category === 'accessories',
  ).length;

  const brandNewProducts = products
    .filter(product => product.price === product.fullPrice)
    .sort((a, b) => b.year - a.year || a.price - b.price);
  const hotPriceProducts = products
    .filter(product => product.price < product.fullPrice)
    .sort(
      (a, b) =>
        b.fullPrice - b.price - (a.fullPrice - a.price) || a.price - b.price,
    );

  return (
    <div className="container">
      <PageTitle className="visuallyHidden">Product Catalog</PageTitle>
      <h2 className={styles.title}>Welcome to Nice Gadgets store!</h2>

      <PicturesSlider slides={HERO_SLIDES} />

      <ProductsSlider
        title="Brand new models"
        products={brandNewProducts}
        isLoading={isLoading}
        hasError={hasError}
        onRetry={() => setReloadKey(key => key + 1)}
      />

      <ShopByCategory
        phonesCount={phonesCount}
        tabletsCount={tabletsCount}
        accessoriesCount={accessoriesCount}
      />

      <ProductsSlider
        title="Hot prices"
        products={hotPriceProducts}
        isLoading={isLoading}
        hasError={hasError}
        onRetry={() => setReloadKey(key => key + 1)}
        compactImages
      />
    </div>
  );
};
