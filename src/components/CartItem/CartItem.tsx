import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { CartItem as CartItemData } from '../../types/CartItem';
import styles from './CartItem.module.scss';

type Props = {
  item: CartItemData;
};

export const CartItem = ({ item }: Props) => {
  const { dispatch } = useCart();
  const { product, quantity } = item;

  return (
    <div className={styles.item}>
      <button
        type="button"
        aria-label={`Remove ${product.name} from cart`}
        onClick={() => dispatch({ type: 'remove', itemId: product.itemId })}
        className={styles.remove}
      >
        <img
          src={`${import.meta.env.BASE_URL}img/icons/close.svg`}
          alt=""
          width={16}
          height={16}
        />
      </button>

      <Link to={`/product/${product.itemId}`} className={styles.imageLink}>
        <img
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.name}
          width={80}
          height={80}
        />
      </Link>

      <Link className={styles.name} to={`/product/${product.itemId}`}>
        {product.name}
      </Link>

      <div className={styles.quantity}>
        <button
          type="button"
          aria-label={`Decrease quantity of ${product.name}`}
          disabled={quantity === 1}
          onClick={() => dispatch({ type: 'decrease', itemId: product.itemId })}
        >
          <img
            src={`${import.meta.env.BASE_URL}img/icons/Minus.svg`}
            alt=""
            width={16}
            height={16}
          />
        </button>

        <span>{quantity}</span>

        <button
          type="button"
          aria-label={`Increase quantity of ${product.name}`}
          onClick={() => dispatch({ type: 'increase', itemId: product.itemId })}
        >
          <img
            src={`${import.meta.env.BASE_URL}img/icons/Plus.svg`}
            alt=""
            width={16}
            height={16}
          />
        </button>
      </div>

      <p className={styles.price}>${product.price * quantity}</p>
    </div>
  );
};
