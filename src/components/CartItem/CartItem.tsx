import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { CartItem as CartItemType } from '../../types/CartItem';
import { useCart } from '../../context/CartContext';
import styles from './CartItem.module.scss';

type Props = {
  item: CartItemType;
};

export const CartItem: React.FC<Props> = ({ item }) => {
  const { removeFromCart, changeQuantity } = useCart();
  const { id, quantity, product } = item;

  const productLink = `/${product.category}/${product.itemId}`;

  return (
    <article className={styles.item}>
      <button
        type="button"
        className={styles.remove}
        aria-label="Remove from cart"
        onClick={() => removeFromCart(id)}
      >
        <i className="fa-solid fa-xmark" />
      </button>

      <Link to={productLink} className={styles.imageLink}>
        <img
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.name}
          className={styles.image}
        />
      </Link>

      <Link to={productLink} className={styles.title}>
        {product.name}
      </Link>

      <div className={styles.quantity}>
        <button
          type="button"
          className={styles.step}
          aria-label="Decrease quantity"
          disabled={quantity === 1}
          onClick={() => changeQuantity(id, -1)}
        >
          <i className="fa-solid fa-minus" />
        </button>

        <span className={styles.count}>{quantity}</span>

        <button
          type="button"
          className={classNames(styles.step, styles.stepPlus)}
          aria-label="Increase quantity"
          onClick={() => changeQuantity(id, 1)}
        >
          <i className="fa-solid fa-plus" />
        </button>
      </div>

      <span className={styles.price}>${product.price * quantity}</span>
    </article>
  );
};
