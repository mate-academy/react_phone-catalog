import { useEffect, useState } from 'react';
import { loadProducts } from '../services/products';
import type { Product } from '../types';

interface CatalogState {
  products: Product[];
  loading: boolean;
  error: boolean;
  reload: () => void;
}

export function useCatalog(): CatalogState {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(false);
    loadProducts()
      .then(items => {
        if (!cancelled) {
          setProducts(items);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return { products, loading, error, reload: () => setAttempt(a => a + 1) };
}
