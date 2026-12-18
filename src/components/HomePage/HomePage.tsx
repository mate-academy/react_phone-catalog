import React from 'react';
import { PicturesSlider } from '../PicturesSlider';
import styles from './HomePage.module.scss';
import { ProductsSlider } from '../ProductsSlider';
import { Product } from '../../types/Product';
import { ShopByCategory } from '../ShopByCategory';
import {
  getBrandNewProducts,
  getHotPriceProducts,
} from '../../utils/productsHelper';

type Props = {
  products: Product[];
};

export const HomePage: React.FC<Props> = ({ products }) => {
  return (
    <div className={styles.page}>
      <h1 className="visually-hidden">Product Catalog</h1>

      <h2 className={`title-h1 ${styles.title}`}>
        Welcome to Nice Gadgets store!
      </h2>

      <PicturesSlider />
      <ProductsSlider
        title="Brand new models"
        products={getBrandNewProducts(products)}
        showFullPrice={false}
      />
      <ShopByCategory products={products} />
      <ProductsSlider
        title="Hot prices"
        products={getHotPriceProducts(products)}
      />
    </div>
  );
};
