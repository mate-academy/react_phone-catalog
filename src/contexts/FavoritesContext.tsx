import { createContext, PropsWithChildren, useMemo, useState } from 'react';
import { Good } from '../utils/types/Good';

type FavoritesContextType = {
  favoritesGoods: Good[];
  setFavoritesGoods: React.Dispatch<React.SetStateAction<Good[]>>;
};

export const FavoritesContext = createContext<FavoritesContextType>({
  favoritesGoods: [],
  setFavoritesGoods: () => {},
});

export const FavoritesProvider = ({ children }: PropsWithChildren) => {
  const [favoritesGoods, setFavoritesGoods] = useState<Good[]>(() => {
    const data = localStorage.getItem('favoritesGoods');

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  });

  const value = useMemo(() => {
    return {
      favoritesGoods,
      setFavoritesGoods,
    };
  }, [favoritesGoods]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
