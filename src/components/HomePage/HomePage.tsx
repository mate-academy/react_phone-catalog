import styles from './HomePage.module.scss';
import { BannerSlider } from '../BannerSlider';
import { useEffect, useState } from 'react';
import { Product } from '../../types/Product';
import { ProductsSlider } from '../ProductsSlider';
import { getProducts } from '../../api/products';
import { ShopByCategory } from '../ShopByCategory';

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isActive = true;

    getProducts()
      .then(loadedProducts => {
        if (isActive) {
          setProducts(loadedProducts);
        }
      })
      .catch(() => {
        if (isActive) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const newModels = [...products].sort((a, b) => b.year - a.year);
  const hotPrices = [...products]
    .filter(product => product.fullPrice > product.price)
    .sort((a, b) => b.fullPrice - b.price - (a.fullPrice - a.price));

  return (
    <div className={styles.page}>
      <h1 className={styles.visuallyHidden}>Product Catalog</h1>

      <h2 className={styles.title}>Welcome to Nice Gadgets store!</h2>

      <BannerSlider />
      {isLoading ? (
        <p>Loading products...</p>
      ) : hasError ? (
        <p>Unable to load products.</p>
      ) : (
        <>
          <ProductsSlider
            title="Brand new models"
            products={newModels}
            showFullPrice={false}
          />

          <ShopByCategory products={products} />
          <ProductsSlider title="Hot prices" products={hotPrices} />
        </>
      )}
    </div>
  );
};
