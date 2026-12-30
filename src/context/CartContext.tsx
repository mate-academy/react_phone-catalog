import { createContext, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CartItem, Product } from '../types/types';

type CartContextValue = {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
  isInCart: (id: string) => boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  changeQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

type Props = {
  children: ReactNode;
};

export function CartProvider({ children }: Props) {
  const [items, setItems] = useLocalStorage<CartItem>('cart');

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce(
        (sum, item) => sum + item.quantity * item.product.price,
        0,
      ),
      isInCart: id => items.some(item => item.id === id),
      addToCart: product =>
        setItems(current =>
          current.some(item => item.id === product.itemId)
            ? current
            : [...current, { id: product.itemId, quantity: 1, product }],
        ),
      removeFromCart: id =>
        setItems(current => current.filter(item => item.id !== id)),
      changeQuantity: (id, quantity) =>
        setItems(current =>
          current.map(item =>
            item.id === id
              ? { ...item, quantity: Math.max(quantity, 1) }
              : item,
          ),
        ),
      clearCart: () => setItems([]),
    }),
    [items, setItems],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}
