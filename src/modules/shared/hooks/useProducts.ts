import { useEffect, useState } from 'react';
import { getProducts } from '../api/products';
import { Product } from '../types/Product';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const reload = () => setRetryCount(prevRetryCount => prevRetryCount + 1);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(setProducts)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, [retryCount]);

  return { products, isLoading, hasError, reload };
};
