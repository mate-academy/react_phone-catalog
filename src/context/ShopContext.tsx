import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type Product = {
  id: string | number;
  itemId?: string;
  name: string;
  category: string;
  price: number;
  fullPrice?: number;
  image?: string;
  images?: string[];
  year?: number;
  screen?: string;
  capacity?: string;
  ram?: string;
  color?: string;
};

type CartLine = {
  product: Product;
  quantity: number;
};

type Shop = {
  cart: CartLine[];
  favorites: Product[];
  addCart: (product: Product) => void;
  removeCart: (id: Product['id']) => void;
  changeQty: (id: Product['id'], quantity: number) => void;
  toggleFavorite: (product: Product) => void;
  clearCart: () => void;
};

const Context = createContext<Shop | null>(null);

const getProductKey = (product: Product) =>
  String(product.itemId ?? product.id);

const matchesProductId = (product: Product, id: Product['id']) =>
  product.id === id || product.itemId === String(id);

export const ShopProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartLine[]>(() =>
    JSON.parse(localStorage.getItem('phone-cart') || '[]'),
  );

  const [favorites, setFavorites] = useState<Product[]>(() =>
    JSON.parse(localStorage.getItem('phone-favorites') || '[]'),
  );

  useEffect(() => {
    localStorage.setItem('phone-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('phone-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const value = useMemo(
    () => ({
      cart,
      favorites,

      addCart: (product: Product) =>
        setCart(current =>
          current.some(
            item => getProductKey(item.product) === getProductKey(product),
          )
            ? current
            : [...current, { product, quantity: 1 }],
        ),

      removeCart: (id: Product['id']) =>
        setCart(current =>
          current.filter(item => !matchesProductId(item.product, id)),
        ),

      changeQty: (id: Product['id'], quantity: number) =>
        setCart(current =>
          current.map(item =>
            matchesProductId(item.product, id)
              ? {
                  ...item,
                  quantity: Math.max(1, quantity),
                }
              : item,
          ),
        ),

      toggleFavorite: (product: Product) =>
        setFavorites(current =>
          current.some(
            item => getProductKey(item) === getProductKey(product),
          )
            ? current.filter(
                item => getProductKey(item) !== getProductKey(product),
              )
            : [...current, product],
        ),

      clearCart: () => setCart([]),
    }),
    [cart, favorites],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export const useShop = () => {
  const value = useContext(Context);

  if (!value) {
    throw new Error('ShopProvider missing');
  }

  return value;
};
