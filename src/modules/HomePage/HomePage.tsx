import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Product, Category } from '../shared/types';
import { getProducts } from '../shared/api/products';
import {
  getBrandNewProducts,
  getHotPriceProducts,
} from '../shared/utils/productSelections';
import { ProductsSlider } from '../shared/components/ProductsSlider';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import { PicturesSlider } from './components/PicturesSlider';
import { Categories } from './components/Categories';
import styles from './HomePage.module.scss';

export const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadProducts = useCallback(() => {
    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(setProducts)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(loadProducts, [loadProducts]);

  const brandNew = useMemo(() => getBrandNewProducts(products), [products]);
  const hotPrices = useMemo(() => getHotPriceProducts(products), [products]);
  const counts = useMemo(() => {
    const result: Record<Category, number> = {
      phones: 0,
      tablets: 0,
      accessories: 0,
    };

    products.forEach(product => {
      result[product.category] += 1;
    });

    return result;
  }, [products]);

  return (
    <div className={styles.page}>
      <h1 className={styles.visuallyHidden}>Product Catalog</h1>
      <p className={styles.title}>Welcome to Nice Gadgets store!</p>

      <PicturesSlider />

      {hasError ? (
        <ErrorMessage onReload={loadProducts} />
      ) : (
        <>
          <ProductsSlider
            title="Brand new models"
            products={brandNew}
            showFullPrice={false}
            isLoading={isLoading}
          />

          <Categories counts={counts} />

          <ProductsSlider
            title="Hot prices"
            products={hotPrices}
            isLoading={isLoading}
          />
        </>
      )}
    </div>
  );
};
