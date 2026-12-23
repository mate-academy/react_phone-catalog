import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Product } from '@/types/Product';

type CartQuantities = Record<string, number>;

interface StoreContextValue {
  products: Product[];
  yearByKey: Map<string, number>;
  cartIds: Set<string>;
  cartQuantities: CartQuantities;
  favouriteIds: Set<string>;
  cartCount: number;
  favouritesCount: number;
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (key: string) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onClearCart: () => void;
  onToggleFavourite: (product: Product) => void;
}

const CART_STORAGE_KEY = 'nice_gadgets_cart_v1';
const FAV_STORAGE_KEY = 'nice_gadgets_favourite_ids_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

const getProductKey = (product: Pick<Product, 'id' | 'itemId'>): string =>
  String(product.itemId ?? product.id);

const loadSetFromStorage = (key: string): Set<string> => {
  try {
    const raw = localStorage.getItem(key);

    if (!raw) {
      return new Set();
    }

    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) {
      return new Set();
    }

    return new Set(parsed.map(String));
  } catch {
    return new Set();
  }
};

const loadCartFromStorage = (key: string): CartQuantities => {
  try {
    const raw = localStorage.getItem(key);

    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw) as unknown;

    if (Array.isArray(parsed)) {
      return Object.fromEntries(parsed.map(id => [String(id), 1]));
    }

    if (typeof parsed !== 'object' || parsed === null) {
      return {};
    }

    const result: CartQuantities = {};

    for (const [id, qty] of Object.entries(parsed)) {
      if (typeof qty === 'number' && Number.isFinite(qty) && qty > 0) {
        result[id] = Math.floor(qty);
      }
    }

    return result;
  } catch {
    return {};
  }
};

const saveToStorage = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartQuantities, setCartQuantities] = useState<CartQuantities>(() =>
    loadCartFromStorage(CART_STORAGE_KEY),
  );
  const [favouriteIds, setFavouriteIds] = useState<Set<string>>(() =>
    loadSetFromStorage(FAV_STORAGE_KEY),
  );

  useEffect(() => {
    let cancelled = false;

    const baseUrl = import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;

    fetch(`${baseUrl}api/products.json`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`Failed to load products: ${res.status}`);
        }

        return res.json() as Promise<Product[]>;
      })
      .then(data => {
        if (!cancelled) {
          setProducts(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProducts([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    saveToStorage(CART_STORAGE_KEY, cartQuantities);
  }, [cartQuantities]);

  useEffect(() => {
    saveToStorage(FAV_STORAGE_KEY, Array.from(favouriteIds));
  }, [favouriteIds]);

  const yearByKey = useMemo(() => {
    const map = new Map<string, number>();

    for (const item of products) {
      if (typeof item.year === 'number') {
        if (item.itemId) {
          map.set(item.itemId, item.year);
        }

        map.set(String(item.id), item.year);
      }
    }

    return map;
  }, [products]);

  const cartIds = useMemo(
    () => new Set(Object.keys(cartQuantities)),
    [cartQuantities],
  );

  const cartCount = useMemo(
    () => Object.values(cartQuantities).reduce((sum, qty) => sum + qty, 0),
    [cartQuantities],
  );

  const onAddToCart = useCallback((product: Product) => {
    const key = getProductKey(product);

    setCartQuantities(prev => {
      const next = { ...prev };

      if (next[key]) {
        delete next[key];
      } else {
        next[key] = 1;
      }

      return next;
    });
  }, []);

  const onRemoveFromCart = useCallback((key: string) => {
    setCartQuantities(prev => {
      const next = { ...prev };

      delete next[key];

      return next;
    });
  }, []);

  const onUpdateQuantity = useCallback((key: string, delta: number) => {
    setCartQuantities(prev => {
      const current = prev[key];

      if (!current) {
        return prev;
      }

      const nextQty = current + delta;

      if (nextQty < 1) {
        return prev;
      }

      return {
        ...prev,
        [key]: nextQty,
      };
    });
  }, []);

  const onClearCart = useCallback(() => {
    setCartQuantities({});
  }, []);

  const onToggleFavourite = useCallback((product: Product) => {
    const key = getProductKey(product);

    setFavouriteIds(prev => {
      const next = new Set(prev);

      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }

      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      products,
      yearByKey,
      cartIds,
      cartQuantities,
      favouriteIds,
      cartCount,
      favouritesCount: favouriteIds.size,
      onAddToCart,
      onRemoveFromCart,
      onUpdateQuantity,
      onClearCart,
      onToggleFavourite,
    }),
    [
      products,
      yearByKey,
      cartIds,
      cartQuantities,
      favouriteIds,
      cartCount,
      onAddToCart,
      onRemoveFromCart,
      onUpdateQuantity,
      onClearCart,
      onToggleFavourite,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);

  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }

  return ctx;
};
