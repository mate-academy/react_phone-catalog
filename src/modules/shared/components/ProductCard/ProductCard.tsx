import type { Product } from '../../../../types';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { Link } from 'react-router-dom';
import styles from './ProductCard.module.scss';
import classNames from 'classnames';

type Props = {
  product: Product;
};

export const ProductCard: React.FC<Props> = ({ product }) => {
  const { cartItems, addToCart } = useCart();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  const productActionData = {
    id: product.itemId,
    itemId: product.itemId,
    name: product.name,
    price: product.price,
    image: product.image,
  };

  const favorite = isFavorite(productActionData.id);
  const isAddedToCart = cartItems.some(
    item => item.product.itemId === product.itemId,
  );

  const specifications = [
    { name: 'Screen', value: product.screen },
    { name: 'Capacity', value: product.capacity },
    { name: 'RAM', value: product.ram },
  ];

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromFavorites(productActionData.id);
    } else {
      addToFavorites(productActionData);
    }
  };

  return (
    <div className={styles.card}>
      <Link className={styles.card_imageLink} to={`/product/${product.itemId}`}>
        <img
          className={styles.card_image}
          src={`./${product.image}`}
          alt={product.name}
        />
      </Link>

      <h3 className={styles.card_title}>
        <Link
          className={styles.card_titleLink}
          to={`/product/${product.itemId}`}
        >
          {product.name}
        </Link>
      </h3>

      <div className={styles.card_prices}>
        <span className={styles.card_price}>${product.price}</span>

        {product.fullPrice > product.price && (
          <span className={styles.card_oldPrice}>${product.fullPrice}</span>
        )}
      </div>

      <span className={styles.card_blank} />

      <div className={styles.card_specifications}>
        {specifications.map(specification => (
          <div className={styles.card_specification} key={specification.name}>
            <span className={styles.card_specificationName}>
              {specification.name}
            </span>

            <span className={styles.card_specificationValue}>
              {specification.value}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.card_actions}>
        <button
          className={classNames(styles.card_addToCart, {
            [styles.card_added]: isAddedToCart,
            [styles.card_noAdded]: !isAddedToCart,
          })}
          type="button"
          onClick={() => addToCart(productActionData)}
          disabled={isAddedToCart}
        >
          {isAddedToCart ? 'Added' : 'Add to cart'}
        </button>

        <button
          className={styles.card_favorite}
          type="button"
          onClick={handleFavoriteClick}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <img
            src={
              favorite
                ? './img/icons/Heart_Like.svg'
                : './img/icons/Favorites.svg'
            }
            alt=""
          />
        </button>
      </div>
    </div>
  );
};
