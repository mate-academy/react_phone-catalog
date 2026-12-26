import React, { useEffect, useState } from 'react';
import type { ProductActionData } from '../../../../types/Product';
import { FavoritesContext } from './FavoritesContext';

type Props = {
  children: React.ReactNode;
};

export const FavoritesProvider: React.FC<Props> = ({ children }) => {
  const [favoriteItems, setFavoriteItems] = useState<ProductActionData[]>(
    () => {
      try {
        const savedFavorites = localStorage.getItem('favorites');

        return savedFavorites ? JSON.parse(savedFavorites) : [];
      } catch {
        return [];
      }
    },
  );

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favoriteItems));
    } catch {
      // Просто ігноруємо помилку
    }
  }, [favoriteItems]);

  const addToFavorites = (product: ProductActionData) => {
    setFavoriteItems(currentItems => {
      if (currentItems.some(item => item.id === product.id)) {
        return currentItems;
      }

      return [...currentItems, product];
    });
  };

  const removeFromFavorites = (productId: string) => {
    setFavoriteItems(currentItems =>
      currentItems.filter(item => item.id !== productId),
    );
  };

  const isFavorite = (productId: string) => {
    return favoriteItems.some(item => item.id === productId);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteItems,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
