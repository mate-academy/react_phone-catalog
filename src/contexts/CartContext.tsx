import { createContext, PropsWithChildren, useMemo, useState } from 'react';
import { CartItem } from '../utils/types/CartItem';

type CartContextType = {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
};

export const CartContext = createContext<CartContextType>({
  cartItems: [],
  setCartItems: () => {},
});

export const CartProvider = ({ children }: PropsWithChildren) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const data = localStorage.getItem('cartItems');

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  });

  const value = useMemo(() => {
    return {
      cartItems,
      setCartItems,
    };
  }, [cartItems]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
