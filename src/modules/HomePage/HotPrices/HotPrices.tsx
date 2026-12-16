import { useMemo } from 'react';

import { Container } from '@shared/components/Container';
import { ProductsSlider } from '@shared/components/ProductsSlider';
import type { Product } from '@shared/types';

import s from './HotPrices.module.scss';

interface HotPricesProps {
  products: Product[];
}

export const HotPrices = ({ products }: HotPricesProps) => {
  const hotProducts = useMemo(
    () =>
      products
        .filter(product => product.fullPrice > product.price)
        .sort((a, b) => b.fullPrice - b.price - (a.fullPrice - a.price)),
    [products],
  );

  return (
    <section className={s.section}>
      <Container>
        <ProductsSlider
          title="Hot prices"
          products={hotProducts}
          showDiscount
        />
      </Container>
    </section>
  );
};
