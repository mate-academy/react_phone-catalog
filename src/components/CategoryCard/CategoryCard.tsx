import React from 'react';
import { Link } from 'react-router-dom';
import styles from './CategoryCard.module.scss';

type CategoryCardVariant = 'phones' | 'tablets' | 'accessories';

type Props = {
  to: string;
  title: string;
  subtitle: string;
  variant: CategoryCardVariant;
};

const variantClassName: Record<CategoryCardVariant, string> = {
  phones: styles.phones,
  tablets: styles.tablets,
  accessories: styles.accessories,
};

export const CategoryCard: React.FC<Props> = ({
  to,
  title,
  subtitle,
  variant,
}) => {
  return (
    <Link className={styles.card} to={to}>
      <div className={`${styles.image} ${variantClassName[variant]}`} />

      <div className={styles.content}>
        <div className={styles.title}>{title}</div>
        <div className={styles.subtitle}>{subtitle}</div>
      </div>
    </Link>
  );
};
