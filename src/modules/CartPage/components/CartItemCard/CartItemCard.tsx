import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../../../shared/types';
import { useCart } from '../../../shared/context/CartContext';
import { Icon } from '../../../shared/components/Icon';
import styles from './CartItemCard.module.scss';

type Props = {
  item: CartItem;
};

export const CartItemCard: React.FC<Props> = ({ item }) => {
  const { removeFromCart, changeQuantity } = useCart();
  const { id, quantity, product } = item;
  const link = `/product/${product.itemId}`;

  return (
    <article className={styles.item}>
      <div className={styles.product}>
        <button
          type="button"
          className={styles.remove}
          onClick={() => removeFromCart(id)}
          aria-label={`Remove ${product.name} from cart`}
        >
          <Icon name="close" />
        </button>

        <Link to={link} className={styles.imageLink}>
          <img
            src={product.image}
            alt={product.name}
            className={styles.image}
          />
        </Link>

        <Link to={link} className={styles.name}>
          {product.name}
        </Link>
      </div>

      <div className={styles.controls}>
        <div className={styles.quantity}>
          <button
            type="button"
            className={styles.quantityButton}
            onClick={() => changeQuantity(id, quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
          >
            <Icon name="minus" />
          </button>
          <span className={styles.count}>{quantity}</span>
          <button
            type="button"
            className={styles.quantityButton}
            onClick={() => changeQuantity(id, quantity + 1)}
            aria-label="Increase quantity"
          >
            <Icon name="plus" />
          </button>
        </div>

        <p className={styles.price}>${product.price * quantity}</p>
      </div>
    </article>
  );
};
