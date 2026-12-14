import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { Product } from '../../types/Product';
import styles from './ProductCard.module.scss';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';

type Props = {
  product: Product;
  showFullPrice?: boolean;
};

export const ProductCard: React.FC<Props> = ({
  product,
  showFullPrice = true,
}) => {
  const { category, itemId, name, fullPrice, price, screen, capacity, ram } =
    product;

  const { isInCart, addToCart } = useCart();
  const isAdded = isInCart(itemId);

  const { isFavorite, toggleFavorite } = useFavorites();
  const isFavorited = isFavorite(itemId);

  const productLink = `/${category}/${itemId}`;

  return (
    <article className={styles.card}>
      <Link to={productLink} className={styles.imageLink}>
        <img
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={name}
          className={styles.image}
        />
      </Link>

      <Link to={productLink} className={styles.title}>
        {name}
      </Link>

      <div className={styles.prices}>
        <span className={styles.price}>${price}</span>

        {showFullPrice && fullPrice !== price && (
          <span className={styles.fullPrice}>${fullPrice}</span>
        )}
      </div>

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

      <div className={styles.buttons}>
        <button
          type="button"
          className={classNames(styles.addButton, {
            [styles.addButtonSelected]: isAdded,
          })}
          disabled={isAdded}
          onClick={() => addToCart(product)}
        >
          {isAdded ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          type="button"
          className={classNames(styles.favoriteButton, {
            [styles.favoriteButtonSelected]: isFavorited,
          })}
          aria-label={
            isFavorited ? 'Remove from favorites' : 'Add to favorites'
          }
          onClick={() => toggleFavorite(product.itemId)}
        >
          <i
            className={classNames('fa-heart', {
              'fa-solid': isFavorited,
              'fa-regular': !isFavorited,
            })}
          />
        </button>
      </div>
    </article>
  );
};
