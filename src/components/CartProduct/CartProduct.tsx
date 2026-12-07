import { Link } from 'react-router-dom';
import { CartItem } from '../../types/CartItem';
import style from './CartProduct.module.scss';
import { useCart } from '../../context/CartContext';

type Props = {
  cartItem: CartItem;
};

export const CartProduct: React.FC<Props> = ({ cartItem }) => {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <div className={style.item}>
      <button
        className={style.item__delete}
        type="button"
        onClick={() => removeFromCart(cartItem.product.id)}
      >
        <img
          src="./img/Close.png"
          alt="Close"
          className={style.item__deleteImg}
          aria-label="Close"
        />
      </button>

      <Link
        to={`/product/${cartItem.product.itemId}`}
        className={style.item__product}
      >
        <img
          src={`./${cartItem.product.image}`}
          alt="Product"
          className={style.item__productImg}
          aria-label="Product Image"
        />
      </Link>

      <Link
        to={`/product/${cartItem.product.itemId}`}
        className={style.item__title}
      >
        <span className={style.item__titleText}>{cartItem.product.name}</span>
      </Link>

      <div className={style.item__quantity}>
        <button
          className={`${style.item__quantityButton} ${style['item__quantityButton--decr']}`}
          type="button"
          onClick={() => decreaseQuantity(cartItem.product.id)}
          disabled={cartItem.quantity <= 1}
        >
          <img
            src="./img/Minus.png"
            alt="Decrease"
            className={`${style.item__quantityImg} ${style['item__quantityImg--decr']}`}
            aria-label="Decrease"
          />
        </button>

        <span className={style.item__quantityText}>{cartItem.quantity}</span>

        <button
          className={`${style.item__quantityButton} ${style['item__quantityButton--incr']}`}
          type="button"
          onClick={() => increaseQuantity(cartItem.product.id)}
        >
          <img
            src="./img/Plus.png"
            alt="Increase"
            className={`${style.item__quantityImg} ${style['item__quantityImg--incr']}`}
            aria-label="Increase"
          />
        </button>
      </div>

      <div className={style.item__price}>
        <span
          className={style.item__priceText}
        >{`$${cartItem.product.price * cartItem.quantity}`}</span>
      </div>
    </div>
  );
};
