import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import type { CartProduct } from '../types/CartProduct';
import type { Product } from '../data/products';

type CartContextType = {
  products: CartProduct[];
  cartCount: number;
  addToCart: (product: Product) => void;
  changeQuantity: (id: string, difference: number) => void;
  removeProduct: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType>({
  products: [],
  cartCount: 0,
  addToCart: () => {},
  changeQuantity: () => {},
  removeProduct: () => {},
  clearCart: () => {},
});

type Props = {
  children: ReactNode;
};

export const CartProvider = ({ children }: Props) => {
  const [products, setProducts] = useState<CartProduct[]>(() => {
    try {
      const saved = localStorage.getItem('cart');

      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(products));
  }, [products]);

  const addToCart = (product: Product) => {
    setProducts(current => {
      const exists = current.some(item => item.id === product.id);

      if (exists) {
        return current;
      }

      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  };

  const changeQuantity = (id: string, difference: number) => {
    setProducts(current =>
      current.map(product =>
        product.id === id
          ? {
              ...product,
              quantity: Math.max(1, product.quantity + difference),
            }
          : product,
      ),
    );
  };

  const removeProduct = (id: string) => {
    setProducts(current => current.filter(product => product.id !== id));
  };

  const clearCart = () => {
    setProducts([]);
  };

  const cartCount = products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        products,
        cartCount,
        addToCart,
        changeQuantity,
        removeProduct,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
