import { useContext } from 'react';
import { Good } from '../../../../utils/types/Good';
import styles from './ProductButtons.module.scss';
import classNames from 'classnames';
import { CartContext } from '../../../../contexts/CartContext';
import { CartItem } from '../../../../utils/types/CartItem';
import { FavouritesContext } from '../../../../contexts/FavouritesContext';

type Props = {
  good: Good;
  productCard?: boolean;
};

export const ProductButtons: React.FC<Props> = ({ good, productCard }) => {
  const { cartItems, setCartItems } = useContext(CartContext);
  const { favouritesGoods, setFavouritesGoods } = useContext(FavouritesContext);

  const addToCart = () => {
    const newItem: CartItem = {
      id: good.id,
      quantity: 1,
      product: good,
    };

    setCartItems(prevItems => {
      const updatedItems = [...prevItems, newItem];

      localStorage.setItem('cartItems', JSON.stringify(updatedItems));

      return updatedItems;
    });
  };

  const isProductInCard = cartItems.some(item => item.product.id === good.id);

  const isProductInFavourites = favouritesGoods.some(
    item => item.id === good.id,
  );

  const toggleFavourite = () => {
    setFavouritesGoods(prevItems => {
      let updatedGoods;

      if (isProductInFavourites) {
        updatedGoods = prevItems.filter(item => item.id !== good.id);
      } else {
        updatedGoods = [...prevItems, good];
      }

      localStorage.setItem('favouritesGoods', JSON.stringify(updatedGoods));

      return updatedGoods;
    });
  };

  return (
    <div className={styles.container}>
      <button
        className={classNames(styles.add_to_cart, {
          [styles.add_to_cart_product_card]: productCard,
          [styles.add_to_cart_added]: isProductInCard,
        })}
        onClick={addToCart}
        disabled={isProductInCard}
      >
        {isProductInCard ? 'Added' : 'Add to cart'}
      </button>

      <button
        className={classNames(styles.add_to_favourites, {
          [styles.add_to_favourites_product_card]: productCard,
          [styles.add_to_favourites_added]: isProductInFavourites,
        })}
        onClick={toggleFavourite}
      >
        <div
          className={classNames(styles.heart, {
            [styles.heart_red]: isProductInFavourites,
          })}
        ></div>
      </button>
    </div>
  );
};
