import { LuMinus, LuPlus, LuX } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { useCart } from '../../../../context/CartContext';
import type { CartItem as CartItemType } from '../../../../types/types';
import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './CartItem.module.scss';

type Props = {
  item: CartItemType;
};

export function CartItem({ item }: Props) {
  const { removeFromCart, changeQuantity } = useCart();
  const { id, quantity, product } = item;
  const productPath = `/product/${id}`;

  return (
    <li className={styles['cart-item']}>
      <div className={styles['cart-item__info']}>
        <button
          type="button"
          className={styles['cart-item__remove']}
          aria-label={`Remove ${product.name}`}
          onClick={() => removeFromCart(id)}
        >
          <LuX />
        </button>
        <Link to={productPath} className={styles['cart-item__image']}>
          <img src={getAssetUrl(product.image)} alt={product.name} />
        </Link>
        <Link to={productPath} className={styles['cart-item__name']}>
          {product.name}
        </Link>
      </div>

      <div className={styles['cart-item__controls']}>
        <div className={styles['cart-item__counter']}>
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity === 1}
            onClick={() => changeQuantity(id, quantity - 1)}
          >
            <LuMinus />
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => changeQuantity(id, quantity + 1)}
          >
            <LuPlus />
          </button>
        </div>
        <span className={styles['cart-item__price']}>
          ${product.price * quantity}
        </span>
      </div>
    </li>
  );
}
