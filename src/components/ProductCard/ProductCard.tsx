import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import { publicAsset } from '../../publicAsset';
import styles from './ProductCard.module.scss';

type Props = {
  itemId: string;
  image: string;
  name: string;
  price: number;
  fullPrice?: number;
  screen: string;
  capacity: string;
  ram: string;
  compactImage?: boolean;
};

export const ProductCard: React.FC<Props> = ({
  itemId,
  image,
  name,
  price,
  fullPrice,
  screen,
  capacity,
  ram,
  compactImage = false,
}) => {
  const hasFullPrice = typeof fullPrice === 'number' && fullPrice > price;
  const { addToCart, isInCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const inCart = isInCart(itemId);
  const favorite = isFavorite(itemId);

  return (
    <article className={styles.card}>
      <Link
        className={
          compactImage
            ? `${styles.imageLink} ${styles.imageLinkCompact}`
            : styles.imageLink
        }
        to={`/product/${itemId}`}
      >
        <img
          className={
            compactImage
              ? `${styles.image} ${styles.imageCompact}`
              : styles.image
          }
          src={publicAsset(image)}
          alt={name}
          loading="lazy"
        />
      </Link>

      <Link className={styles.title} to={`/product/${itemId}`}>
        {name}
      </Link>

      <div className={styles.prices}>
        <span className={styles.price}>${price}</span>
        {hasFullPrice && <span className={styles.fullPrice}>${fullPrice}</span>}
      </div>

      <div className={styles.divider} />

      <dl className={styles.specs}>
        <div className={styles.spec}>
          <dt className={styles.specName}>Screen</dt>
          <dd className={styles.specValue}>{screen}</dd>
        </div>

        <div className={styles.spec}>
          <dt className={styles.specName}>Capacity</dt>
          <dd className={styles.specValue}>{capacity}</dd>
        </div>

        <div className={styles.spec}>
          <dt className={styles.specName}>RAM</dt>
          <dd className={styles.specValue}>{ram}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <button
          className={inCart ? `${styles.add} ${styles.addActive}` : styles.add}
          type="button"
          onClick={() => addToCart(itemId)}
          disabled={inCart}
        >
          {inCart ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          className={
            favorite ? `${styles.fav} ${styles.favActive}` : styles.fav
          }
          type="button"
          aria-label={favorite ? 'Remove from favourites' : 'Add to favourites'}
          onClick={() => toggleFavorite(itemId)}
        >
          <svg
            className={styles.favIcon}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d={[
                'M8 13.2L7.3 12.57C3.4 9.05 1 6.87 1 4.2',
                'C1 2.02 2.72 1 4.25 1C5.48 1 6.55 1.64 7.13 2.64',
                'H8.87C9.45 1.64 10.52 1 11.75 1C13.28 1 15 2.02 15 4.2',
                'C15 6.87 12.6 9.05 8.7 12.57L8 13.2Z',
              ].join('')}
              stroke="currentColor"
              fill={favorite ? 'currentColor' : 'none'}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
};
