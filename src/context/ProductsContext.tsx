import { createContext, useContext, useEffect, useState } from 'react';

import type { ReactNode } from 'react';
import { getProducts } from '../data/products';
import type { Product } from '../data/products';

type ProductsContextType = {
  products: Product[];
  loading: boolean;
  error: string | null;
};

const ProductsContext = createContext<ProductsContextType>({
  products: [],
  loading: true,
  error: null,
});

type Props = {
  children: ReactNode;
};

export const ProductsProvider = ({ children }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ProductsContext.Provider value={{ products, loading, error }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => useContext(ProductsContext);
