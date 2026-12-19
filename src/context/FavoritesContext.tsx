import { createContext, ReactNode, useContext, useMemo } from 'react';
import { Product } from '../types/Product';
import { useLocalStorage } from '../hooks/useLocalStorage';

type FavoritesContextType = {
  favorites: Product[];
  isFavorite: (productId: number) => boolean;
  toggleFavorite: (product: Product) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useLocalStorage<Product[]>('favorites', []);

  const value = useMemo<FavoritesContextType>(
    () => ({
      favorites,
      isFavorite: id => favorites.some(item => item.id === id),
      toggleFavorite: product =>
        setFavorites(current =>
          current.some(item => item.id === product.id)
            ? current.filter(item => item.id !== product.id)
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
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }

  return context;
};
