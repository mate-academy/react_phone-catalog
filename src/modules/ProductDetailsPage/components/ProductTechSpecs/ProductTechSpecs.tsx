import { ProductSpecs } from '@shared/components/ProductSpecs';
import type { ProductDetails } from '@shared/types';

import { getProductSpecs } from '../../utils/getProductSpecs';
import s from './ProductTechSpecs.module.scss';

interface ProductTechSpecsProps {
  product: ProductDetails;
}

export const ProductTechSpecs = ({ product }: ProductTechSpecsProps) => {
  const specs = getProductSpecs(product);

  return (
    <section className={s.techSpecs}>
      <h2 className={s.title}>Tech specs</h2>

      <ProductSpecs specs={specs} variant="full" />
    </section>
  );
};
