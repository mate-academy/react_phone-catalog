import classNames from 'classnames';
import type { Product } from '../../../../types/types';
import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './ProductCard.module.scss';
import { Link } from 'react-router-dom';
import { ProductButtons } from '../ProductButtons';

type Props = {
  product: Product;
  isCompact?: boolean;
};

export function ProductCard({ product, isCompact = false }: Props) {
  const productPath = `/product/${product.itemId}`;

  return (
    <div
      className={classNames(styles['product-card'], {
        [styles['product-card--compact']]: isCompact,
      })}
    >
      <Link to={productPath} className={styles['product-card__img']}>
        <img src={getAssetUrl(product.image)} alt={product.name} />
      </Link>
      <h3 className={styles['product-card__title']}>
        <Link to={productPath}>{product.name}</Link>
      </h3>
      <span className={styles['product-card__price']}>
        {product.price}${' '}
        {product.fullPrice !== product.price && (
          <span className={styles['product-card__price-discount']}>
            {product.fullPrice}$
          </span>
        )}
      </span>

      <div className={styles['product-card__characteristics']}>
        <div className={styles['product-card__characteristic']}>
          <span>Screen</span>
          <p>{product.screen}</p>
        </div>
        <div className={styles['product-card__characteristic']}>
          <span>Capacity</span>
          <p>{product.capacity}</p>
        </div>
        <div className={styles['product-card__characteristic']}>
          <span>RAM</span>
          <p>{product.ram}</p>
        </div>
      </div>

      <div className={styles['product-card__buttons']}>
        <ProductButtons
          product={product}
          size={isCompact ? 'compact' : 'small'}
        />
      </div>
    </div>
  );
}
