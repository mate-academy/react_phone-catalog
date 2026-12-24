import { useEffect, useMemo, useState } from 'react';
import styles from './HomePage.module.scss';

import { ProductsSlider } from '../../../shared/components/ProductsSlider';
import { CategoryName, Product } from '../../../shared/types/Product';
import { getProducts } from '../../../shared/api/products';
import { getHotPrices, getBrandNew } from '../../../shared/utils/products';
import { ShopByCategory } from '../ShopByCategory';
import { Category } from '../../../shared/types/Category';
import { Loader } from '../../../shared/components/Loader';
import { PicturesSlider } from '../PicturesSlider';

const categories: Category[] = [
  {
    key: 'phones',
    description: 'Mobile phones',
    img: 'img/category-phones.webp',
  },
  {
    key: 'tablets',
    description: 'Tablets',
    img: 'img/category-tablets.png',
  },
  {
    key: 'accessories',
    description: 'Accessories',
    img: 'img/category-accessories.png',
  },
];

const images = [
  { src: 'img/banner-phones.png', alt: 'Phones' },
  { src: 'img/banner-tablets.png', alt: 'Tablets' },
  { src: 'img/banner-accessories.png', alt: 'Accessories' },
];

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, []);

  const hotPrices = useMemo(
    () => getHotPrices(products).slice(0, 10),
    [products],
  );
  const brandNew = useMemo(
    () => getBrandNew(products).slice(0, 10),
    [products],
  );

  const itemsCountByCategory = useMemo(
    () =>
      products.reduce(
        (acc, product: Product) => ({
          ...acc,
          [product.category]: (acc[product.category] ?? 0) + 1,
        }),
        {} as Record<CategoryName, number>,
      ),
    [products],
  );

  return (
    <div className={styles.homePage}>
      <h1 className={styles.homePage__name}>Product Catalog</h1>
      <h2 className={styles.homePage__title}>Welcome to Nice Gadgets store!</h2>

      <div className={styles.homePage__section}>
        <PicturesSlider images={images} />
      </div>

      {isLoading && (
        <div className={styles.homePage__section}>
          <Loader />
        </div>
      )}
      {hasError && (
        <h2 className={styles.homePage__section}>Something went wrong</h2>
      )}

      {!isLoading && !hasError && (
        <>
          <div className={styles.homePage__section}>
            <ProductsSlider
              title="Brand new models"
              products={brandNew}
              showDiscount={false}
            />
          </div>

          <div className={styles.homePage__section}>
            <ShopByCategory
              categories={categories}
              itemsCount={category => itemsCountByCategory[category] ?? 0}
            />
          </div>

          <div className={styles.homePage__section}>
            <ProductsSlider
              title="Hot prices"
              products={hotPrices}
              showDiscount={true}
            />
          </div>
        </>
      )}
    </div>
  );
};
