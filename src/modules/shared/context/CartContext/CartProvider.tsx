import { useEffect, useState } from 'react';
import { CartContext, CartItem } from './CartContext';
import type { ProductActionData } from '../../../../types';

type Props = {
  children: React.ReactNode;
};

export const CartProvider: React.FC<Props> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('cart');

      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    } catch {
      // Просто ігноруємо помилку
    }
  }, [cartItems]);

  const addToCart = (product: ProductActionData) => {
    setCartItems(currentItems => {
      const existingItem = currentItems.find(
        item => item.product.itemId === product.itemId,
      );

      if (existingItem) {
        return currentItems.map(item =>
          item.product.itemId === product.itemId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(currentItems =>
      currentItems.filter(item => item.product.itemId !== productId),
    );
  };

  const increaseQuantity = (productId: string) => {
    setCartItems(currentItems =>
      currentItems.map(item =>
        item.product.itemId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  };

  const decreaseQuantity = (productId: string) => {
    setCartItems(currentItems =>
      currentItems.map(item =>
        item.product.itemId === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
