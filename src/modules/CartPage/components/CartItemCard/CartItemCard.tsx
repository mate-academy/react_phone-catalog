import { Link } from 'react-router-dom';
import styles from './CartItemCard.module.scss';
import { CartItem } from '../../../../utils/types/CartItem';
import classNames from 'classnames';

type Props = {
  item: CartItem;
  onRemove: (currentItemId: number) => void;
  onChangeQuantity: (currentItemId: number, change: number) => void;
  removingItemId: number | null;
};

export const CartItemCard: React.FC<Props> = ({
  item: { product, quantity, id },
  onRemove,
  onChangeQuantity,
  removingItemId,
}) => {
  const { category, itemId, image, name, price } = product;

  return (
    <article
      className={classNames(styles.container, {
        [styles.container_removing]: removingItemId === id,
      })}
    >
      <div className={styles.wrapper_first}>
        <button
          className={styles.button_delete}
          onClick={() => onRemove(id)}
        ></button>

        <Link to={`/${category}/${itemId}`} className={styles.image_link}>
          <img src={image} alt={name} className={styles.image} />
        </Link>

        <Link to={`/${category}/${itemId}`} className={styles.name}>
          {name}
        </Link>
      </div>

      <div className={styles.wrapper_second}>
        <div className={styles.quantity_container}>
          <button
            className={classNames(styles.quantity_button, {
              [styles.quantity_button_disabled]: quantity === 1,
            })}
            onClick={() => onChangeQuantity(id, -1)}
            disabled={quantity === 1}
          >
            <div
              className={classNames(styles.icon_minus, {
                [styles.icon_minus_disabled]: quantity === 1,
              })}
            ></div>
          </button>

          <p className={styles.quantity}>{quantity}</p>

          <button
            className={styles.quantity_button}
            onClick={() => onChangeQuantity(id, 1)}
          >
            <div className={styles.icon_plus}></div>
          </button>
        </div>

        <p className={styles.price}>{`$${price * quantity}`}</p>
      </div>
    </article>
  );
};
