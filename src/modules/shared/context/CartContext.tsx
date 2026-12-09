import React, { useCallback, useContext, useMemo } from 'react';
import { CartItem, Product } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

type CartContextValue = {
  cartItems: CartItem[];
  totalQuantity: number;
  totalPrice: number;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  changeQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
};

const CartContext = React.createContext<CartContextValue | null>(null);

type Props = {
  children: React.ReactNode;
};

export const CartProvider: React.FC<Props> = ({ children }) => {
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>('cart', []);

  const addToCart = useCallback(
    (product: Product) => {
      setCartItems(current => {
        if (current.some(item => item.id === product.itemId)) {
          return current;
        }

        return [...current, { id: product.itemId, quantity: 1, product }];
      });
    },
    [setCartItems],
  );

  const removeFromCart = useCallback(
    (id: string) => {
      setCartItems(current => current.filter(item => item.id !== id));
    },
    [setCartItems],
  );

  const changeQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity < 1) {
        return;
      }

      setCartItems(current =>
        current.map(item => (item.id === id ? { ...item, quantity } : item)),
      );
    },
    [setCartItems],
  );

  const clearCart = useCallback(() => setCartItems([]), [setCartItems]);

  const value = useMemo(() => {
    const ids = new Set(cartItems.map(item => item.id));

    return {
      cartItems,
      totalQuantity: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: cartItems.reduce(
        (sum, item) => sum + item.quantity * item.product.price,
        0,
      ),
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      isInCart: (id: string) => ids.has(id),
    };
  }, [cartItems, addToCart, removeFromCart, changeQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
};
