import classNames from 'classnames';

import s from './ProductPrice.module.scss';

interface ProductPriceProps {
  price: number;
  fullPrice: number;
  showDiscount?: boolean;
  variant?: 'card' | 'details';
}

export const ProductPrice = ({
  price,
  fullPrice,
  showDiscount = false,
  variant = 'card',
}: ProductPriceProps) => {
  const hasDiscount = price < fullPrice;

  return (
    <div
      className={classNames(s.prices, {
        [s.details]: variant === 'details',
      })}
    >
      <p className={s.price}>${price}</p>

      {showDiscount && hasDiscount && (
        <p className={s.oldPrice}>${fullPrice}</p>
      )}
    </div>
  );
};
