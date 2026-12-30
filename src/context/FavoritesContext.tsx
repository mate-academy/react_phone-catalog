import { createContext, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Product } from '../types/types';

type FavoritesContextValue = {
  favorites: Product[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (product: Product) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

type Props = {
  children: ReactNode;
};

export function FavoritesProvider({ children }: Props) {
  const [favorites, setFavorites] = useLocalStorage<Product>('favorites');

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      isFavorite: id => favorites.some(product => product.itemId === id),
      toggleFavorite: product =>
        setFavorites(current =>
          current.some(item => item.itemId === product.itemId)
            ? current.filter(item => item.itemId !== product.itemId)
            : [...current, product],
        ),
    }),
    [favorites, setFavorites],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
}
