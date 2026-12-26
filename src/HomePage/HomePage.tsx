import { useEffect, useState } from 'react';
import { Product } from '../types';
import { getProducts } from '../services/products';
import { PicturesSlider } from './components/PicturesSlider';
import { ProductsSlider } from '../HomePage/components/ProductsSlider';
import { ShopByCategory } from './components/ShopByCategory';
import styles from './HomePage.module.scss';

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const brandNewProducts = [...products]
    .sort((a, b) => b.year - a.year)
    .slice(0, 10); //щоб було 10 карток, а не всі

  const hotPriceProducts = [...products]
    .sort((a, b) => b.fullPrice - b.price - (a.fullPrice - a.price))
    .slice(0, 10);

  return (
    <div className={styles.homePage}>
      <h1 className={styles.visuallyHidden}>Product Catalog</h1>

      <h2 className={styles.homePage_title}>Welcome to Nice Gadgets store!</h2>

      <div className={styles.picturesSlider}>
        <PicturesSlider />
      </div>

      <div className={styles.productsSlider}>
        <ProductsSlider title="Brand new models" products={brandNewProducts} />
      </div>

      <section className={styles.shopByCategory}>
        <ShopByCategory products={products} />
      </section>

      <div className={styles.productsSlider}>
        <ProductsSlider title="Hot prices" products={hotPriceProducts} />
      </div>
    </div>
  );
};
