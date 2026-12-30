import { useNavigate } from 'react-router-dom';
import type { ProductDetails } from '../../../../types/types';
import { ProductButtons } from '../../../shared/components/ProductButtons';
import { getColorHex, normalizeColor } from './colors';
import styles from './ProductActions.module.scss';

type Props = {
  product: ProductDetails;
};

export function ProductActions({ product }: Props) {
  const navigate = useNavigate();

  const specs = [
    ['Screen', product.screen],
    ['Resolution', product.resolution],
    ['Processor', product.processor],
    ['RAM', product.ram],
  ];

  const selectVariant = (color: string, capacity: string) => {
    const variantId = [
      product.namespaceId,
      capacity.toLowerCase(),
      normalizeColor(color),
    ].join('-');

    navigate(`/product/${variantId}`, {
      replace: true,
      state: { keepScroll: true },
    });
  };

  return (
    <div className={styles['product-actions']}>
      <span className={styles['product-actions__id']}>
        ID: {product.catalogProduct.id}
      </span>

      <div className={styles['product-actions__content']}>
        <fieldset className={styles['product-actions__group']}>
          <legend className={styles['product-actions__label']}>
            Available colors
          </legend>
          <div className={styles['product-actions__options']}>
            {product.colorsAvailable.map(color => (
              <label
                className={styles['product-actions__color']}
                key={color}
                title={color}
              >
                <input
                  className={styles['product-actions__input']}
                  type="radio"
                  name="color"
                  aria-label={color}
                  checked={
                    normalizeColor(color) === normalizeColor(product.color)
                  }
                  onChange={() => selectVariant(color, product.capacity)}
                />
                <span
                  className={styles['product-actions__swatch']}
                  style={{ backgroundColor: getColorHex(color) }}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles['product-actions__group']}>
          <legend className={styles['product-actions__label']}>
            Select capacity
          </legend>
          <div className={styles['product-actions__options']}>
            {product.capacityAvailable.map(capacity => (
              <label
                className={styles['product-actions__capacity']}
                key={capacity}
              >
                <input
                  className={styles['product-actions__input']}
                  type="radio"
                  name="capacity"
                  checked={capacity === product.capacity}
                  onChange={() => selectVariant(product.color, capacity)}
                />
                <span className={styles['product-actions__capacity-text']}>
                  {capacity.replace(/(\d)([a-z])/i, '$1 $2')}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles['product-actions__prices']}>
          <span className={styles['product-actions__price']}>
            ${product.priceDiscount}
          </span>
          {product.priceRegular !== product.priceDiscount && (
            <s className={styles['product-actions__old-price']}>
              ${product.priceRegular}
            </s>
          )}
        </div>

        <div className={styles['product-actions__buttons']}>
          <ProductButtons product={product.catalogProduct} size="large" />
        </div>

        <dl className={styles['product-actions__specs']}>
          {specs.map(([name, value]) => (
            <div className={styles['product-actions__spec']} key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
