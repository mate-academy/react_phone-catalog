import { useMemo } from 'react';

import { Container } from '@shared/components/Container';
import { ProductsSlider } from '@shared/components/ProductsSlider';
import type { Product } from '@shared/types';

import styles from './BrandNewModels.module.scss';

interface BrandNewModelsProps {
  products: Product[];
}

export const BrandNewModels = ({ products }: BrandNewModelsProps) => {
  const newestProducts = useMemo(
    () => [...products].sort((a, b) => b.year - a.year),
    [products],
  );

  return (
    <section className={styles.section}>
      <Container>
        <ProductsSlider title="Brand new models" products={newestProducts} />
      </Container>
    </section>
  );
};
