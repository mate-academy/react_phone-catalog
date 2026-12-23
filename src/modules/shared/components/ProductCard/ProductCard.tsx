import { Link } from 'react-router-dom';
import styles from './ProductCard.module.scss';
import { Product, ProductSpec } from '@/types/Product';
import { HeartIcon } from '@/icons/HeartIcon';

type ProductCardProps = {
  product: Product;
  isAdded: boolean;
  isFavourite: boolean;
  showFullPrice?: boolean;
  onAddToCart: (product: Product) => void;
  onToggleFavourite: (product: Product) => void;
};

const resolveImageSrc = (product: Product): string => {
  const candidate =
    product.image ?? (Array.isArray(product.images) ? product.images[0] : '');

  if (!candidate) {
    return '';
  }

  if (candidate.startsWith('/') || candidate.startsWith('http')) {
    return candidate;
  }

  return `/${candidate}`;
};

export const ProductCard = ({
  product,
  isAdded,
  isFavourite,
  showFullPrice = true,
  onAddToCart,
  onToggleFavourite,
}: ProductCardProps) => {
  const { id, itemId, category, name, screen, capacity, ram } = product;

  const currentPrice = product.price ?? product.priceDiscount ?? 0;
  const regularPrice = product.fullPrice ?? product.priceRegular;
  const imageSrc = resolveImageSrc(product);

  const specs: ProductSpec[] = [
    { label: 'Screen', value: screen },
    { label: 'Capacity', value: capacity },
    { label: 'RAM', value: ram },
  ];

  const productSlug = itemId ?? id;
  const productDetailsPath = `/${category}/${productSlug}`;

  return (
    <article className={styles['product-card']}>
      <Link
        to={productDetailsPath}
        className={styles['product-card__img-link']}
      >
        <img
          src={imageSrc}
          alt={name}
          className={styles['product-card__img']}
        />
      </Link>

      <Link to={productDetailsPath} className={styles['product-card__title']}>
        {name}
      </Link>

      <div className={styles['product-card__bottom']}>
        <div className={styles['product-card__price-row']}>
          <span className={styles['product-card__price']}>${currentPrice}</span>
          {showFullPrice && regularPrice && regularPrice > currentPrice && (
            <span className={styles['product-card__full-price']}>
              ${regularPrice}
            </span>
          )}
        </div>

        <dl className={styles['product-card__specs']}>
          {specs.map(({ label, value }) => (
            <div className={styles['product-card__spec']} key={label}>
              <dt className={styles['product-card__spec-name']}>{label}</dt>
              <dd className={styles['product-card__spec-value']}>{value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles['product-card__actions']}>
          <button
            type="button"
            className={`${styles['product-card__add-btn']} ${
              isAdded ? styles['product-card__add-btn--added'] : ''
            }`}
            onClick={() => onAddToCart(product)}
          >
            {isAdded ? 'Added' : 'Add to cart'}
          </button>

          <button
            type="button"
            aria-label="Add to favourites"
            className={`btn ${styles['product-card__fav-btn']} ${
              isFavourite ? `btn--selected ${styles['btn--selected']}` : ''
            }`}
            onClick={() => onToggleFavourite(product)}
          >
            <HeartIcon isFilled={isFavourite} />
          </button>
        </div>
      </div>
    </article>
  );
};
