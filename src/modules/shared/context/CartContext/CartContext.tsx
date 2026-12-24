import type { ProductActionData } from '../../../../types';
import { createContext, useContext } from 'react';

export type CartItem = {
  product: ProductActionData;
  quantity: number;
};

export type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: ProductActionData) => void;
  removeFromCart: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextType | null>(null);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
};
