import { CartItem as CartItemType } from '../../../../types/cart';
import { useCart } from '../../../../hooks/useCart';

import styles from './CartItem.module.scss';

import { BASE_URL } from '../../../../constants/config';

interface Props {
  item: CartItemType;
}

export const CartItem = ({ item }: Props) => {
  const { id, product, quantity } = item;

  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <li className={styles.cartItem}>
      <div className={styles.productInfo}>
        <button
          type="button"
          className={styles.removeButton}
          aria-label={`Remove ${product.name} from cart`}
          onClick={() => removeFromCart(id)}
        >
          <img src={`${BASE_URL}img/icons/close.svg`} alt="" />
        </button>

        <img
          src={`${BASE_URL}${product.image}`}
          alt={product.name}
          className={styles.image}
        />

        <span className={styles.name}>{product.name}</span>
      </div>

      <div className={styles.controls}>
        <div className={styles.quantityControls}>
          <button
            type="button"
            className={styles.quantityButton}
            aria-label="Decrease quantity"
            disabled={quantity === 1}
            onClick={() => decreaseQuantity(id)}
          >
            <img src={`${BASE_URL}img/icons/minus.svg`} alt="" />
          </button>

          <span className={styles.quantity}>{quantity}</span>

          <button
            type="button"
            className={styles.quantityButton}
            aria-label="Increase quantity"
            onClick={() => increaseQuantity(id)}
          >
            <img src={`${BASE_URL}img/icons/plus.svg`} alt="" />
          </button>
        </div>

        <span className={styles.price}>${product.price * quantity}</span>
      </div>
    </li>
  );
};
