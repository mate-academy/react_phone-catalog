import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { PropsWithChildren } from 'react';
import { CartItem, Product } from '../types';
import { loadProducts } from '../services/products';
import {
  addItem,
  clampQuantity,
  computeTotals,
  parseStoredCart,
  PROMO_CODES,
  syncWithCatalog,
  Totals,
} from './cartLogic';

interface CartContextValue extends Totals {
  items: CartItem[];
  totalQuantity: number;
  promo: string | null;
  isDrawerOpen: boolean;
  /** Increments on every add, lets the UI play a "bump" animation. */
  addedCount: number;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  changeQuantity: (id: string, next: number) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = 'nice_gadgets_cart';
const promoKey = 'nice_gadgets_promo';

const readPromo = () => {
  try {
    const saved = window.localStorage.getItem(promoKey);

    return saved && PROMO_CODES[saved] ? saved : null;
  } catch {
    return null;
  }
};

const readCart = () => {
  try {
    return parseStoredCart(window.localStorage.getItem(storageKey));
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: PropsWithChildren) => {
  const [items, setItems] = useState<CartItem[]>(readCart);
  const [promo, setPromo] = useState<string | null>(readPromo);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [addedCount, setAddedCount] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items));

      if (promo) {
        window.localStorage.setItem(promoKey, promo);
      } else {
        window.localStorage.removeItem(promoKey);
      }
    } catch {
      // storage can be unavailable (private mode); the cart still works
    }
  }, [items, promo]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey) {
        setItems(parseStoredCart(event.newValue));
      }

      if (event.key === promoKey) {
        setPromo(
          event.newValue && PROMO_CODES[event.newValue] ? event.newValue : null,
        );
      }
    };

    window.addEventListener('storage', onStorage);

    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    let cancelled = false;

    loadProducts()
      .then(catalog => {
        if (!cancelled) {
          setItems(current => syncWithCatalog(current, catalog));
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  const addToCart = useCallback((product: Product) => {
    setItems(current => addItem(current, product));
    setAddedCount(count => count + 1);
    setIsDrawerOpen(true);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setItems(current => current.filter(item => item.id !== id));
  }, []);

  const changeQuantity = useCallback((id: string, next: number) => {
    setItems(current =>
      current.map(item =>
        item.id === id ? { ...item, quantity: clampQuantity(next) } : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromo(null);
  }, []);

  const applyPromo = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();

    if (!PROMO_CODES[normalized]) {
      return false;
    }

    setPromo(normalized);

    return true;
  }, []);

  const removePromo = useCallback(() => setPromo(null), []);
  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const totals = useMemo(() => computeTotals(items, promo), [items, promo]);

  const value = useMemo<CartContextValue>(
    () => ({
      ...totals,
      totalQuantity: totals.quantity,
      items,
      promo,
      isDrawerOpen,
      addedCount,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      isInCart: (id: string) => items.some(item => item.id === id),
      applyPromo,
      removePromo,
      openDrawer,
      closeDrawer,
    }),
    [
      totals,
      items,
      promo,
      isDrawerOpen,
      addedCount,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      applyPromo,
      removePromo,
      openDrawer,
      closeDrawer,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
};
