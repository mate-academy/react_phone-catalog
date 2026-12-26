import { createContext, useContext, useEffect, useState } from 'react';
import { CartItem } from '../types/CartItem';
import { Product } from '../types/Product';

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  changeQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalQuantity: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCartItems = localStorage.getItem('cartItems');

    if (!savedCartItems) {
      return [];
    }

    try {
      const result: unknown = JSON.parse(savedCartItems);

      return Array.isArray(result) ? result : [];
    } catch {
      return [];
    }
  });

  const addToCart = (product: Product) => {
    const id = String(product.itemId);

    setCartItems((currentCartItems): CartItem[] => {
      const existingItem = currentCartItems.find(item => item.id === id);

      if (existingItem) {
        return currentCartItems;
      }

      return [...currentCartItems, { id, quantity: 1, product }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(currentCartItems =>
      currentCartItems.filter(item => item.id !== id),
    );
  };

  const changeQuantity = (id: string, delta: number) => {
    setCartItems(currentCartItems =>
      currentCartItems.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        changeQuantity,
        clearCart,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const cart = useContext(CartContext);

  if (cart === null) {
    throw new Error('hook called outside CartProvider');
  }

  return cart;
};
