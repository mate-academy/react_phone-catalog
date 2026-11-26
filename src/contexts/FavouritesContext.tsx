import { createContext, PropsWithChildren, useMemo, useState } from 'react';
import { Good } from '../utils/types/Good';

type FavouritesContextType = {
  favouritesGoods: Good[];
  setFavouritesGoods: React.Dispatch<React.SetStateAction<Good[]>>;
};

export const FavouritesContext = createContext<FavouritesContextType>({
  favouritesGoods: [],
  setFavouritesGoods: () => {},
});

export const FavouritesProvider = ({ children }: PropsWithChildren) => {
  const [favouritesGoods, setFavouritesGoods] = useState<Good[]>(() => {
    const data = localStorage.getItem('favouritesGoods');

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  });

  const value = useMemo(() => {
    return {
      favouritesGoods,
      setFavouritesGoods,
    };
  }, [favouritesGoods]);

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
};
