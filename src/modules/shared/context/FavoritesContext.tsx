import React, { useCallback, useContext, useMemo } from 'react';
import { Product } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

type FavoritesContextValue = {
  favorites: Product[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (id: string) => boolean;
};

const FavoritesContext = React.createContext<FavoritesContextValue | null>(
  null,
);

type Props = {
  children: React.ReactNode;
};

export const FavoritesProvider: React.FC<Props> = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage<Product[]>('favorites', []);

  const toggleFavorite = useCallback(
    (product: Product) => {
      setFavorites(current => {
        if (current.some(item => item.itemId === product.itemId)) {
          return current.filter(item => item.itemId !== product.itemId);
        }

        return [...current, product];
      });
    },
    [setFavorites],
  );

  const value = useMemo(() => {
    const ids = new Set(favorites.map(item => item.itemId));

    return {
      favorites,
      toggleFavorite,
      isFavorite: (id: string) => ids.has(id),
    };
  }, [favorites, toggleFavorite]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
};
