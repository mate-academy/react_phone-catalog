import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { ProductActions } from '../ProductActions';
import styles from './ProductCard.module.scss';

type Props = {
  product: Product;
  showFullPrice?: boolean;
};

export const ProductCard: React.FC<Props> = ({
  product,
  showFullPrice = true,
}) => {
  const { itemId, name, image, price, fullPrice, screen, capacity, ram } =
    product;
  const link = `/product/${itemId}`;
  const specs = [
    { label: 'Screen', value: screen },
    { label: 'Capacity', value: capacity },
    { label: 'RAM', value: ram },
  ];

  return (
    <article className={styles.card}>
      <Link to={link} className={styles.imageLink}>
        <img src={image} alt={name} className={styles.image} loading="lazy" />
      </Link>

      <Link to={link} className={styles.title}>
        {name}
      </Link>

      <p className={styles.prices}>
        <span className={styles.price}>${price}</span>
        {showFullPrice && fullPrice !== price && (
          <span className={styles.fullPrice}>${fullPrice}</span>
        )}
      </p>

      <dl className={styles.specs}>
        {specs.map(spec => (
          <div key={spec.label} className={styles.spec}>
            <dt className={styles.specLabel}>{spec.label}</dt>
            <dd className={styles.specValue}>{spec.value}</dd>
          </div>
        ))}
      </dl>

      <ProductActions product={product} />
    </article>
  );
};
