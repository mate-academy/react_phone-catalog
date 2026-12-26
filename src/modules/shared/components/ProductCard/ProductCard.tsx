import cn from 'classnames';
import { Link } from 'react-router-dom';
import { Product } from '../../types/Product';
import styles from './ProductCard.module.scss';

import { useCart } from '../../context/CartProvider';
import { useFavorites } from '../../context/FavoritesProvider';
import favouritesIcon from '../../images/icons/favourites.svg';
import favouritesFilledIcon from '../../images/icons/favourites-filled.svg';

type Props = {
  product: Product;
  showDiscount: boolean;
};

export const ProductCard = ({ product, showDiscount }: Props) => {
  const { favorites, toggleFavorite } = useFavorites();
  const { cartItems, addToCart } = useCart();
  const productLink = `/product/${product.itemId}`;
  const isFavorite = favorites.includes(product.itemId);
  const isInCart = cartItems.some(item => item.id === product.itemId);

  const specs = [
    { name: 'Screen', value: product.screen },
    { name: 'Capacity', value: product.capacity },
    { name: 'RAM', value: product.ram },
  ];

  return (
    <article className={styles.product}>
      <Link to={productLink} className={styles.product__link}>
        <img
          className={styles.product__image}
          src={product.image}
          alt={product.name}
        />
      </Link>

      <Link to={productLink} className={styles.product__title}>
        {product.name}
      </Link>

      <div className={styles['product__price-container']}>
        <p className={styles.product__price}>${product.price}</p>
        {showDiscount && (
          <p className={styles.product__fullprice}>${product.fullPrice}</p>
        )}
      </div>

      <dl className={styles.product__specs}>
        {specs.map(({ name, value }) => (
          <div key={name} className={styles.product__spec}>
            <dt className={styles['product__spec-name']}>{name}</dt>
            <dd className={styles['product__spec-value']}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.product__buttons}>
        <button
          className={cn(
            styles.product__button,
            isInCart
              ? styles['product__button--cartAdded']
              : styles['product__button--cart'],
          )}
          type="button"
          onClick={() => addToCart(product)}
        >
          {isInCart ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          className={cn(
            styles.product__button,
            styles['product__button--favorite'],
          )}
          type="button"
          onClick={() => toggleFavorite(product.itemId)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <img
            className={styles['product__button-icon']}
            src={isFavorite ? favouritesFilledIcon : favouritesIcon}
            alt=""
          />
        </button>
      </div>
    </article>
  );
};
