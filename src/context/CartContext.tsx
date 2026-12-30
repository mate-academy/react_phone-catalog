import { createContext, useReducer, useEffect } from 'react';
import type { Dispatch, ReactNode } from 'react';
import { CartItem } from '../types/CartItem';
import { cartReducer, CartAction } from '../reducers/cartReducer';

type CartContextType = {
  cart: CartItem[];
  dispatch: Dispatch<CartAction>;
};

export const CartContext = createContext<CartContextType | null>(null);

type Props = {
  children: ReactNode;
};

const loadCart = (): CartItem[] => {
  try {
    const stored = localStorage.getItem('phone-catalog-cart');
    const parsed = stored ? JSON.parse(stored) : [];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(item => ({
      ...item,
      id: item.product.itemId,
    }));
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: Props) => {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  useEffect(() => {
    localStorage.setItem('phone-catalog-cart', JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
