import { useContext } from 'react';

import { FavoritesContext } from '../context/FavoritesContext';

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (context === undefined) {
    throw new Error('Failed to access favorites');
  }

  return context;
};
