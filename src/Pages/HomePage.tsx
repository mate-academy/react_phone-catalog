/* eslint-disable max-len */
import { Hero } from '../Components/Hero/Hero';
import { SectionWithSlider } from '../Components/SectionWithSlider/SectionWithSlider';
import products from '../../public/api/products.json';
import { ShopByCategory } from '../Components/ShopByCategory/ShopByCategory';

export function HomePage() {
  const newModelsProducts = [...products]
    .sort((a, b) => b.year - a.year)
    .slice(0, 16);

  const hotPrices = [...products]
    .filter(el => {
      const diff = el.fullPrice - el.price;

      if (diff >= 80) {
        return el;
      }

      return;
    })
    .slice(0, 16);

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
