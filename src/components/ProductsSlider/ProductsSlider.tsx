import { CSSProperties, useEffect, useState } from 'react';
import { Product } from '../../types/Product';
import { useVisibleCount } from '../../hooks/useVisibleCount';
import { ProductCard } from '../ProductCard';
import { SliderButton } from '../SliderButton';
import styles from './ProductsSlider.module.scss';

type Props = {
  title: string;
  products: Product[];
};

export const ProductsSlider = ({ title, products }: Props) => {
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, products.length - visible);

  useEffect(() => {
    setIndex(current => Math.min(current, maxIndex));
  }, [maxIndex]);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.buttons}>
          <SliderButton
            direction="left"
            disabled={index === 0}
            onClick={() => setIndex(current => Math.max(0, current - 1))}
          />
          <SliderButton
            direction="right"
            disabled={index >= maxIndex}
            onClick={() => setIndex(current => Math.min(maxIndex, current + 1))}
          />
        </div>
      </div>

      <div className={styles.viewport}>
        <ul
          className={styles.track}
          style={{ '--visible': visible, '--index': index } as CSSProperties}
        >
          {products.map(product => (
            <li key={product.id} className={styles.item}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
