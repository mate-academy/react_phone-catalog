import { Product } from '@shared/types';
import { Link, useLocation } from 'react-router-dom';
import s from './ProductCard.module.scss';

import { ProductActions } from '@shared/components/ProductActions';
import { ProductPrice } from '@shared/components/ProductPrice';
import { ProductSpecs } from '@shared/components/ProductSpecs';
interface ProductCardProps {
  product: Product;
  showDiscount?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showDiscount,
}) => {
  const {
    image,
    name,
    fullPrice,
    price,
    screen,
    capacity,
    ram,
    itemId,
    category,
  } = product;

  const { pathname, state } = useLocation();

  const productUrl = `/${category}/${itemId}`;

  const navigationState = pathname === productUrl ? state : { fromApp: true };

  return (
    <article className={s.productCard}>
      <Link to={productUrl} state={navigationState} className={s.imageLink}>
        <img src={image} alt={name} className={s.productImage} loading="lazy" />
      </Link>

      <Link to={productUrl} state={navigationState}>
        <p className={s.productName}>{name}</p>
      </Link>
      <div className={s.prices}>
        <ProductPrice
          price={price}
          fullPrice={fullPrice}
          showDiscount={showDiscount}
        />
      </div>
      <div className={s.productSpecs}>
        <ProductSpecs
          specs={[
            { label: 'Screen:', value: screen },
            { label: 'Capacity:', value: capacity },
            { label: 'RAM:', value: ram },
          ]}
        />
      </div>
      <div className={s.productCardButtons}>
        <ProductActions product={product} />
      </div>
    </article>
  );
};
