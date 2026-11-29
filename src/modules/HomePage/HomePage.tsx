import { useState, useEffect } from 'react';

import { PicturesSlider } from '../../components/PicturesSlider';
import { ProductsSlider } from '../../components/ProductsSlider';
import { ShopByCategory } from './components/ShopByCategory';

import type { Product } from '../../types/product';

import styles from './HomePage.module.scss';

import { BASE_URL } from '../../constants/config';

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const brandNewProducts = [...products].sort(
    (productA, productB) => productB.year - productA.year,
  );

  const hotPricesProducts = products
    .filter(product => product.fullPrice > product.price)
    .sort((productA, productB) => {
      const discountA = productA.fullPrice - productA.price;
      const discountB = productB.fullPrice - productB.price;

      return discountB - discountA;
    });

  const phonesCount = products.filter(
    product => product.category === 'phones',
  ).length;

  const tabletsCount = products.filter(
    product => product.category === 'tablets',
  ).length;

  const accessoriesCount = products.filter(
    product => product.category === 'accessories',
  ).length;

  useEffect(() => {
    const loadProducts = async () => {
      const response = await fetch(`${BASE_URL}api/products.json`);
      const data: Product[] = await response.json();

      setProducts(data);
    };

    loadProducts();
  }, []);

  return (
    <div className={styles.home}>
      <h1 className={styles.visuallyHidden}>Product Catalog</h1>

      <section className={styles.hero}>
        <h2 className={styles.title}>Welcome to Nice Gadgets store!</h2>

        <PicturesSlider />
      </section>

      <section className={styles.section}>
        <ProductsSlider title="Brand new models" products={brandNewProducts} />
      </section>

      <ShopByCategory
        phonesCount={phonesCount}
        tabletsCount={tabletsCount}
        accessoriesCount={accessoriesCount}
      />

      <section className={styles.section}>
        <ProductsSlider title="Hot prices" products={hotPricesProducts} />
      </section>
    </div>
  );
};
