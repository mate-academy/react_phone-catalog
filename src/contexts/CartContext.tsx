import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

type CartItem = {
  itemId: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  totalQuantity: number;
  isInCart: (itemId: string) => boolean;
  addToCart: (itemId: string) => void;
  removeFromCart: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  decreaseQuantity: (itemId: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = 'phone-catalog-cart';

const CartContext = createContext<CartContextValue | null>(null);

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as CartItem[];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      item =>
        typeof item?.itemId === 'string' &&
        typeof item?.quantity === 'number' &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>(readInitialCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const isInCart = (itemId: string) =>
      items.some(item => item.itemId === itemId);

    const addToCart = (itemId: string) => {
      setItems(current => {
        if (current.some(item => item.itemId === itemId)) {
          return current;
        }

        return [...current, { itemId, quantity: 1 }];
      });
    };

    const removeFromCart = (itemId: string) => {
      setItems(current => current.filter(item => item.itemId !== itemId));
    };

    const increaseQuantity = (itemId: string) => {
      setItems(current =>
        current.map(item =>
          item.itemId === itemId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    };

    const decreaseQuantity = (itemId: string) => {
      setItems(current =>
        current
          .map(item =>
            item.itemId === itemId
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter(item => item.quantity > 0),
      );
    };

    const clearCart = () => setItems([]);

    return {
      items,
      totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
      isInCart,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
}

export type { CartItem };
