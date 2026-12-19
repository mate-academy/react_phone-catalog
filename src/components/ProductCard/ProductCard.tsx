import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { Product } from '../../types/Product';
import { assetUrl } from '../../utils/api';
import { formatSpec } from '../../utils/format';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { HeartFilledIcon, HeartIcon } from '../Icons';
import styles from './ProductCard.module.scss';

export const ProductCard = ({ product }: { product: Product }) => {
  const { isInCart, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const added = isInCart(product.id);
  const favorite = isFavorite(product.id);
  const link = `/product/${product.itemId}`;
  const hasDiscount = product.fullPrice > product.price;

  return (
    <article className={styles.card}>
      <Link to={link} className={styles.photo}>
        <img src={assetUrl(product.image)} alt={product.name} />
      </Link>

      <h3 className={styles.title}>
        <Link to={link}>{product.name}</Link>
      </h3>

      <div className={styles.price}>
        <span className={styles.current}>${product.price}</span>
        {hasDiscount && (
          <span className={styles.old}>${product.fullPrice}</span>
        )}
      </div>

      <hr className={styles.divider} />

      <dl className={styles.specs}>
        <div className={styles.spec}>
          <dt>Screen</dt>
          <dd>{product.screen}</dd>
        </div>
        <div className={styles.spec}>
          <dt>Capacity</dt>
          <dd>{formatSpec(product.capacity)}</dd>
        </div>
        <div className={styles.spec}>
          <dt>RAM</dt>
          <dd>{formatSpec(product.ram)}</dd>
        </div>
      </dl>

      <div className={styles.buttons}>
        <button
          type="button"
          className={classNames(styles.cart, { [styles.added]: added })}
          onClick={() => addToCart(product)}
        >
          {added ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          type="button"
          className={classNames(styles.favorite, {
            [styles.favoriteActive]: favorite,
          })}
          aria-label={favorite ? 'Remove from favourites' : 'Add to favourites'}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product)}
        >
          {favorite ? <HeartFilledIcon /> : <HeartIcon />}
        </button>
      </div>
    </article>
  );
};
