import { createContext, useContext, useEffect, useState } from 'react';

type FavoritesContextType = {
  favorites: string[];
  toggleFavorite: (itemId: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavoritesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    const savedFavorites = localStorage.getItem('favorites');

    if (!savedFavorites) {
      return [];
    }

    try {
      const result: unknown = JSON.parse(savedFavorites);

      return Array.isArray(result) ? result : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (itemId: string) => {
    setFavorites(currentFavorites =>
      currentFavorites.includes(itemId)
        ? currentFavorites.filter(id => id !== itemId)
        : [...currentFavorites, itemId],
    );
  };

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const favorite = useContext(FavoritesContext);

  if (favorite === null) {
    throw new Error('hook called outside FavoritesProvider');
  }

  return favorite;
};
