import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

type FavoritesContextValue = {
  favoriteIds: string[];
  favoritesCount: number;
  isFavorite: (itemId: string) => boolean;
  toggleFavorite: (itemId: string) => void;
  clearFavorites: () => void;
};

const STORAGE_KEY = 'phone-catalog-favorites';

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function readInitialFavorites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as string[];

    return Array.isArray(parsed)
      ? parsed.filter(item => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [favoriteIds, setFavoriteIds] =
    useState<string[]>(readInitialFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const value = useMemo<FavoritesContextValue>(() => {
    const isFavorite = (itemId: string) => favoriteIds.includes(itemId);

    const toggleFavorite = (itemId: string) => {
      setFavoriteIds(current =>
        current.includes(itemId)
          ? current.filter(id => id !== itemId)
          : [...current, itemId],
      );
    };

    const clearFavorites = () => setFavoriteIds([]);

    return {
      favoriteIds,
      favoritesCount: favoriteIds.length,
      isFavorite,
      toggleFavorite,
      clearFavorites,
    };
  }, [favoriteIds]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }

  return context;
}
