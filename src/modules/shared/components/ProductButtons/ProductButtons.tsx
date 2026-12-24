import { useContext } from 'react';
import { Good } from '../../../../utils/types/Good';
import styles from './ProductButtons.module.scss';
import classNames from 'classnames';
import { CartContext } from '../../../../contexts/CartContext';
import { CartItem } from '../../../../utils/types/CartItem';
import { FavoritesContext } from '../../../../contexts/FavoritesContext';

type Props = {
  good: Good;
  productCard?: boolean;
};

export const ProductButtons: React.FC<Props> = ({ good, productCard }) => {
  const { cartItems, setCartItems } = useContext(CartContext);
  const { favoritesGoods, setFavoritesGoods } = useContext(FavoritesContext);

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

  const isProductInFavorites = favoritesGoods.some(item => item.id === good.id);

  const toggleFavorite = () => {
    setFavoritesGoods(prevItems => {
      let updatedGoods;

      if (isProductInFavorites) {
        updatedGoods = prevItems.filter(item => item.id !== good.id);
      } else {
        updatedGoods = [...prevItems, good];
      }

      localStorage.setItem('favoritesGoods', JSON.stringify(updatedGoods));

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
        className={classNames(styles.add_to_favorites, {
          [styles.add_to_favorites_product_card]: productCard,
          [styles.add_to_favorites_added]: isProductInFavorites,
        })}
        onClick={toggleFavorite}
      >
        <div
          className={classNames(styles.heart, {
            [styles.heart_red]: isProductInFavorites,
          })}
        ></div>
      </button>
    </div>
  );
};
