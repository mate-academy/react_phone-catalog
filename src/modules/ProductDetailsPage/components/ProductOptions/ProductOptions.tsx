import React from 'react';
import classNames from 'classnames';
import { Product, ProductDetails } from '../../../shared/types';
import { getColorHex } from '../../../shared/utils/colors';
import { ProductActions } from '../../../shared/components/ProductActions';
import styles from './ProductOptions.module.scss';

type Props = {
  details: ProductDetails;
  product: Product | null;
  productNumber?: number;
  onColorChange: (color: string) => void;
  onCapacityChange: (capacity: string) => void;
};

export const ProductOptions: React.FC<Props> = ({
  details,
  product,
  productNumber,
  onColorChange,
  onCapacityChange,
}) => {
  const shortSpecs = [
    { label: 'Screen', value: details.screen },
    { label: 'Resolution', value: details.resolution },
    { label: 'Processor', value: details.processor },
    { label: 'RAM', value: details.ram },
  ];

  return (
    <div className={styles.options}>
      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          Available colors
          {productNumber && (
            <span className={styles.productId}>ID: {productNumber}</span>
          )}
        </legend>

        <div className={styles.colors}>
          {details.colorsAvailable.map(color => (
            <label
              key={color}
              className={classNames(styles.color, {
                [styles.colorActive]: color === details.color,
              })}
              title={color}
            >
              <input
                type="radio"
                name="color"
                value={color}
                checked={color === details.color}
                onChange={() => onColorChange(color)}
                className={styles.radio}
              />
              <span className={styles.radio}>{color}</span>
              <span
                className={styles.colorSwatch}
                style={{ backgroundColor: getColorHex(color) }}
              />
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>Select capacity</legend>

        <div className={styles.capacities}>
          {details.capacityAvailable.map(capacity => (
            <label
              key={capacity}
              className={classNames(styles.capacity, {
                [styles.capacityActive]: capacity === details.capacity,
              })}
            >
              <input
                type="radio"
                name="capacity"
                value={capacity}
                checked={capacity === details.capacity}
                onChange={() => onCapacityChange(capacity)}
                className={styles.radio}
              />
              {capacity.replace(/(\d)([A-Z])/, '$1 $2')}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.prices}>
        <span className={styles.price}>${details.priceDiscount}</span>
        {details.priceDiscount !== details.priceRegular && (
          <span className={styles.fullPrice}>${details.priceRegular}</span>
        )}
      </div>

      {product && <ProductActions product={product} size="large" />}

      <dl className={styles.specs}>
        {shortSpecs.map(spec => (
          <div key={spec.label} className={styles.spec}>
            <dt className={styles.specLabel}>{spec.label}</dt>
            <dd className={styles.specValue}>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
