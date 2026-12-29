/* eslint-disable max-len */
import { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { SectionWithSlider } from './components/SectionWithSlider';
import { ShopByCategory } from './components/ShopByCategory';
import { Product } from '../../types/types';
import { getProducts } from '../../api/products';

export function HomePage() {
  const [newModelsProducts, setNewModelsProducts] = useState<Product[]>([]);
  const [hotPrices, setHotPrices] = useState<Product[]>([]);

  useEffect(() => {
    getProducts()
      .then(products => {
        const newModels = [...products]
          .sort((a, b) => b.year - a.year)
          .slice(0, 16);

        const hot = [...products]
          .filter(el => el.fullPrice - el.price >= 80)
          .slice(0, 16);

        setNewModelsProducts(newModels);
        setHotPrices(hot);
      })
      .catch(() => {
        setNewModelsProducts([]);
        setHotPrices([]);
      });
  }, []);

  return (
    <div>
      <Hero />
      <SectionWithSlider
        title={'Brand new models'}
        products={newModelsProducts}
      />
      <ShopByCategory />
      <SectionWithSlider title={'Hot prices'} products={hotPrices} />
    </div>
  );
}
