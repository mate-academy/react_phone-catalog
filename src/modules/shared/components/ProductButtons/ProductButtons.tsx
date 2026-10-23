import { useContext } from 'react';
import { Good } from '../../../../utils/types/Good';
import styles from './ProductButtons.module.scss';
import classNames from 'classnames';
import { CartContext } from '../../../../contexts/CartContext';
import { CartItem } from '../../../../utils/types/CartItem';

type Props = {
  good: Good;
  productCard?: boolean;
};

export const ProductButtons: React.FC<Props> = ({ good, productCard }) => {
  const { cartItems, setCartItems } = useContext(CartContext);

  const addToCart = () => {
    const newItem: CartItem = {
      id: good.id,
      quantity: 1,
      product: good,
    };

    setCartItems(prevItems => [...prevItems, newItem]);
  };

  const isProductinCard = cartItems.some(item => item.product.id === good.id);

  return (
    <div className={styles.container}>
      <button
        className={classNames(styles.add_to_cart, {
          [styles.add_to_cart_product_card]: productCard,
          [styles.add_to_cart_added]: isProductinCard,
        })}
        onClick={addToCart}
        disabled={isProductinCard}
      >
        {isProductinCard ? 'Added to cart' : 'Add to cart'}
      </button>

      <button
        // className={`${} ${} ${styles.add_to_favourites_added}`}
        className={classNames(styles.add_to_favourites, {
          [styles.add_to_favourites_product_card]: productCard,
        })}
      ></button>
    </div>
  );
};
