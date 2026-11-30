import React from 'react';
import { CategoryCard } from '../CategoryCard';
import styles from './ShopByCategory.module.scss';

type Props = {
  phonesCount: number;
  tabletsCount: number;
  accessoriesCount: number;
};

export const ShopByCategory: React.FC<Props> = ({
  phonesCount,
  tabletsCount,
  accessoriesCount,
}) => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Shop by category</h2>

      <div className={styles.grid}>
        <CategoryCard
          to="/phones"
          title="Mobile phones"
          subtitle={`${phonesCount} models`}
          variant="phones"
        />

        <CategoryCard
          to="/tablets"
          title="Tablets"
          subtitle={`${tabletsCount} models`}
          variant="tablets"
        />

        <CategoryCard
          to="/accessories"
          title="Accessories"
          subtitle={`${accessoriesCount} models`}
          variant="accessories"
        />
      </div>
    </section>
  );
};
