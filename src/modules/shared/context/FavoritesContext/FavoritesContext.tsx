import type { ProductActionData } from '../../../../types/Product';
import { createContext, useContext } from 'react';

export type FavoritesContextType = {
  favoriteItems: ProductActionData[];
  addToFavorites: (product: ProductActionData) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
};

export const FavoritesContext = createContext<FavoritesContextType | null>(
  null,
);

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }

  return context;
};
