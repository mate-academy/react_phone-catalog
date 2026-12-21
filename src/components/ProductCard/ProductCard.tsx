import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import { formatCurrency } from '../../utils/format';
import { ColorDots } from '../ColorDots';
import { Icon } from '../Icon';
import type { Product } from '../../types';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
  showDiscount?: boolean;
}

export const ProductCard = ({
  product,
  showDiscount = true,
}: ProductCardProps) => {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const id = product.itemId;
  const inCart = isInCart(id);
  const favorite = isFavorite(id);
  const link = `/product/${id}`;
  const isGrouped = (product.colors?.length ?? 0) > 1;
  const hasDiscount = showDiscount && product.fullPrice > product.price;
  const details = [product.screen, product.capacity, product.ram]
    .filter(value => value && value !== '-')
    .join(' · ');

  return (
    <motion.article
      className={styles.card}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      data-testid="product-card"
    >
      <button
        type="button"
        className={`${styles.favorite} ${favorite ? styles.favoriteActive : ''}`}
        onClick={() => toggleFavorite(id)}
        aria-pressed={favorite}
        aria-label={
          favorite
            ? `Remove ${product.name} from favorites`
            : `Add ${product.name} to favorites`
        }
      >
        <motion.span
          key={String(favorite)}
          className={styles.favoriteIcon}
          initial={{ scale: favorite ? 0.5 : 1 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 600, damping: 14 }}
        >
          <Icon name={favorite ? 'heart-fill' : 'heart'} size={20} />
        </motion.span>
      </button>

      <Link to={link} className={styles.preview} aria-label={product.name}>
        <img
          src={product.image}
          alt=""
          width={400}
          height={400}
          loading="lazy"
          decoding="async"
        />
      </Link>

      <div className={styles.body}>
        {product.year >= 2025 && <span className={styles.badge}>New</span>}
        <Link to={link} className={styles.title}>
          {product.modelName ?? product.name}
        </Link>
        {details && <p className={styles.meta}>{details}</p>}
        {product.colors && <ColorDots colors={product.colors} />}

        <div className={styles.footer}>
          <p className={styles.price}>
            {isGrouped && <span className={styles.from}>From </span>}
            <strong>{formatCurrency(product.price)}</strong>
            {hasDiscount && (
              <s className={styles.oldPrice}>
                {formatCurrency(product.fullPrice)}
              </s>
            )}
          </p>
          <button
            type="button"
            className={`btn btn-sm ${inCart ? styles.added : 'btn-primary'}`}
            onClick={() => (inCart ? removeFromCart(id) : addToCart(product))}
            aria-pressed={inCart}
            aria-label={
              inCart
                ? `Remove ${product.name} from cart`
                : `Add ${product.name} to cart`
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={inCart ? 'added' : 'add'}
                className={styles.buttonLabel}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
              >
                {inCart ? (
                  <>
                    <Icon name="check" size={16} /> Added
                  </>
                ) : (
                  'Add'
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.article>
  );
};
