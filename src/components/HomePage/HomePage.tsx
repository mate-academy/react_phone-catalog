import React from 'react';
import { PicturesSlider } from '../PicturesSlider';
import styles from './HomePage.module.scss';

export const HomePage: React.FC = () => {
  return (
    <div className={styles.page}>
      <h1 className="visually-hidden">Product Catalog</h1>

      <h2 className={`title-h1 ${styles.title}`}>
        Welcome to Nice Gadgets store!
      </h2>

      <PicturesSlider />
    </div>
  );
};
