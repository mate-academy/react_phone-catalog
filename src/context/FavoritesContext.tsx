import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

import type { Product } from '../types/product';

export interface FavoritesContextType {
  favoriteProducts: Product[];
  toggleFavorite: (product: Product) => void;
  error: string | null;
  totalFavorites: number;
}

export const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined,
);

interface Props {
  children: ReactNode;
}

export const FavoritesProvider = ({ children }: Props) => {
  const [error, setError] = useState<string | null>(null);

  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>(() => {
    try {
      const savedFavorites = localStorage.getItem('favorites');

      if (savedFavorites === null) {
        return [];
      }

      const parsedFavorites = JSON.parse(savedFavorites);

      return Array.isArray(parsedFavorites) ? parsedFavorites : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favoriteProducts));

      setError(null);
    } catch {
      setError('Failed to save favourites');
    }
  }, [favoriteProducts]);

  const toggleFavorite = (product: Product) => {
    setFavoriteProducts(prevProducts => {
      const isAlreadyFavorite = prevProducts.some(
        item => item.itemId === product.itemId,
      );

      if (isAlreadyFavorite) {
        return prevProducts.filter(item => item.itemId !== product.itemId);
      }

      return [...prevProducts, product];
    });
  };

  const totalFavorites = favoriteProducts.length;

  return (
    <FavoritesContext.Provider
      value={{
        favoriteProducts,
        toggleFavorite,
        error,
        totalFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
