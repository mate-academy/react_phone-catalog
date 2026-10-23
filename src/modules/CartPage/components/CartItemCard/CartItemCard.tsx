import { Link } from 'react-router-dom';
import styles from './CartItemCard.module.scss';
import { CartItem } from '../../../../utils/types/CartItem';

type Props = {
  item: CartItem;
  onRemove: (currentItemId: number) => void;
};

export const CartItemCard: React.FC<Props> = ({
  item: { product, quantity },
  // onRemove,
}) => {
  const { category, itemId, image, name, price } = product;

  return (
    <article className={styles.container}>
      <div className={styles.wrapper_first}>
        <button className={styles.button_delete}></button>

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
            className={`${styles.quantity_button} ${styles.quantity_button_disabled}`}
          >
            <div
              className={`${styles.icon_minus} ${styles.icon_minus_disabled}`}
            ></div>
          </button>

          <p className={styles.quantity}>{quantity}</p>

          <button className={styles.quantity_button}>
            <div className={styles.icon_plus}></div>
          </button>
        </div>

        <p className={styles.price}>{`$${price}`}</p>
      </div>
    </article>
  );
};
