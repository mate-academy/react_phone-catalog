import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartIcon } from '@/icons/HeartIcon';
import { Category, ProductDetails } from '@/api/products';
import styles from './ProductActions.module.scss';
import { Product } from '@/types';

const COLOR_MAP: Record<string, string> = {
  black: '#222222',
  spaceblack: '#2b2a2f',
  'space black': '#2b2a2f',
  spacegray: '#4f4d52',
  'space gray': '#4f4d52',
  silver: '#ebebe3',
  gold: '#f9e5c9',
  rosegold: '#e8b5a7',
  'rose gold': '#e8b5a7',
  midnight: '#202937',
  starlight: '#f0ece1',
  blue: '#215e7c',
  red: '#a51d24',
  green: '#394c42',
  purple: '#5f566e',
  yellow: '#f3d060',
  coral: '#ee6d5a',
  white: '#fafafa',
};

const buildVariantId = (namespaceId: string, capacity: string, color: string) =>
  `${namespaceId}-${capacity.toLowerCase().replace(/\s+/g, '')}-${color
    .toLowerCase()
    .replace(/\s+/g, '-')}`;

const getCapacityLabel = (
  category: Category,
  capacityAvailable: string[] = [],
): string => {
  const hasCaseSize = capacityAvailable.some(item =>
    /^\d+mm$/i.test(item.replace(/\s+/g, '')),
  );

  if (hasCaseSize) {
    return 'Select case size';
  }

  if (category === 'accessories') {
    return 'Select size';
  }

  return 'Select capacity';
};

interface ProductActionsProps {
  product: ProductDetails;
  category: Category;
  shortId: string;
  isAdded?: boolean;
  isFavourite?: boolean;
  onAddToCart?: (product: Product) => void;
  onToggleFavourite?: (product: Product) => void;
}

export const ProductActions = ({
  product,
  category,
  shortId,
  isAdded: externalIsAdded,
  isFavourite: externalIsFavourite,
  onAddToCart,
  onToggleFavourite,
}: ProductActionsProps) => {
  const navigate = useNavigate();
  const groupId = useId();
  const [localAdded, setLocalAdded] = useState(false);
  const [localFavourite, setLocalFavourite] = useState(false);

  const isAdded = externalIsAdded ?? localAdded;
  const isFavourite = externalIsFavourite ?? localFavourite;

  const handleSelectVariant = (nextCapacity: string, nextColor: string) => {
    const nextId = buildVariantId(product.namespaceId, nextCapacity, nextColor);

    if (nextId !== product.id) {
      navigate(`/${category}/${nextId}`);
    }
  };

  const capacityLabel = getCapacityLabel(category, product.capacityAvailable);

  const cardProduct = {
    id: product.id,
    itemId: product.id,
    category,
    name: product.name,
    price: product.priceDiscount,
    fullPrice: product.priceRegular,
    image: product.images[0] ?? '',
    screen: product.screen,
    capacity: product.capacity,
    ram: product.ram,
  } as Product;

  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart(cardProduct);

      return;
    }

    setLocalAdded(prev => !prev);
  };

  const handleFavouriteClick = () => {
    if (onToggleFavourite) {
      onToggleFavourite(cardProduct);

      return;
    }

    setLocalFavourite(prev => !prev);
  };

  return (
    <div className={styles.actions}>
      <div className={styles.actions__topMeta}>
        <span className="text-small">Available colors</span>
        <span className={`text-small ${styles.actions__id}`}>
          ID: {shortId}
        </span>
      </div>

      <ul
        className={styles.actions__colors}
        role="radiogroup"
        aria-label="Available colors"
      >
        {product.colorsAvailable.map(color => {
          const isSelected = color === product.color;
          const swatch = COLOR_MAP[color.toLowerCase()] ?? color;
          const inputId = `${groupId}-color-${color}`;

          return (
            <li key={color}>
              <label
                htmlFor={inputId}
                className={`${styles.actions__colorBtn} ${
                  isSelected ? styles['actions__colorBtn--active'] : ''
                }`}
              >
                <input
                  id={inputId}
                  type="radio"
                  name={`${groupId}-color`}
                  value={color}
                  checked={isSelected}
                  aria-label={`Select color ${color}`}
                  className={styles.actions__radioInput}
                  onChange={() => handleSelectVariant(product.capacity, color)}
                />
                <span
                  className={styles.actions__colorSwatch}
                  style={{ backgroundColor: swatch }}
                />
              </label>
            </li>
          );
        })}
      </ul>

      <div className={styles.actions__section}>
        <span className="text-small">{capacityLabel}</span>
        <ul
          className={styles.actions__capacities}
          role="radiogroup"
          aria-label={capacityLabel}
        >
          {product.capacityAvailable.map(capacity => {
            const isSelected = capacity === product.capacity;
            const inputId = `${groupId}-capacity-${capacity}`;

            return (
              <li key={capacity}>
                <label
                  htmlFor={inputId}
                  className={`${styles.actions__capacityBtn} ${
                    isSelected ? styles['actions__capacityBtn--active'] : ''
                  }`}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name={`${groupId}-capacity`}
                    value={capacity}
                    checked={isSelected}
                    className={styles.actions__radioInput}
                    onChange={() =>
                      handleSelectVariant(capacity, product.color)
                    }
                  />
                  <span>{capacity}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.actions__price}>
        <span className={styles.actions__priceDiscount}>
          ${product.priceDiscount}
        </span>
        <span className={styles.actions__priceRegular}>
          ${product.priceRegular}
        </span>
      </div>

      <div className={styles.actions__buttons}>
        <button
          type="button"
          className={`${styles['actions__add-btn']} ${
            isAdded ? styles['actions__add-btn--added'] : ''
          }`}
          onClick={handleAddClick}
        >
          {isAdded ? 'Added' : 'Add to cart'}
        </button>

        <button
          type="button"
          aria-label="Add to favourites"
          className={`btn ${styles['actions__fav-btn']} ${
            isFavourite ? `btn--selected ${styles['btn--selected']}` : ''
          }`}
          onClick={handleFavouriteClick}
        >
          <HeartIcon isFilled={isFavourite} />
        </button>
      </div>

      <dl className={`${styles.actions__specs} text-small`}>
        <div className={styles.actions__specRow}>
          <dt>Screen</dt>
          <dd>{product.screen}</dd>
        </div>
        <div className={styles.actions__specRow}>
          <dt>Resolution</dt>
          <dd>{product.resolution}</dd>
        </div>
        <div className={styles.actions__specRow}>
          <dt>Processor</dt>
          <dd>{product.processor}</dd>
        </div>
        <div className={styles.actions__specRow}>
          <dt>RAM</dt>
          <dd>{product.ram}</dd>
        </div>
      </dl>
    </div>
  );
};
