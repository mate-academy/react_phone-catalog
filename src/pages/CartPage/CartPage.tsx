import { CartProduct } from '../../components/CartProduct';
import { useCart } from '../../context/CartContext';

export const CartPage = () => {
  const { cartItems } = useCart();

  return (
    <>
      <div>
        <img src="" alt="" />
        <span>Back</span>
      </div>

      {cartItems.map(cartItem => (
        <CartProduct key={cartItem.id} cartItem={cartItem} />
      ))}
    </>
  );
};
