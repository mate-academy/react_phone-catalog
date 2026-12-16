import { CartItem } from './types/CartItem';

export function getTotalItems(cartItems: CartItem[]) {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}
