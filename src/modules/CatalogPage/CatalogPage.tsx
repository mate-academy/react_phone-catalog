import { useCallback, useEffect, useState } from 'react';
import { Category, Product } from '../../types/types';
import { getProducts } from '../../api/products';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { CatalogTitle } from './components/CatalogTitle';
import { Loader } from '../shared/components/Loader';
import { Catalog } from './components/Catalog';
import styles from './CatalogPage.module.scss';

type Props = {
  category: Category;
  title: string;
};

export function CatalogPage({ category, title }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingError, setLoadingError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    setLoadingError(false);

    getProducts()
      .then(res => {
        const categoryProducts = res.filter(
          (el: Product) => el.category === category,
        );

        setProducts(categoryProducts);
      })
      .catch(() => {
        setLoadingError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [category, reloadKey]);

  const reload = useCallback(() => setReloadKey(key => key + 1), []);

  return (
    <section className={styles.catalog}>
      <div className="container">
        <Breadcrumbs />

        <CatalogTitle title={title} count={products.length} />
        {isLoading ? (
          <div className={styles.catalog__loader}>
            <Loader />
          </div>
        ) : loadingError ? (
          <div className={styles.catalog__error} role="alert">
            <p>Something went wrong</p>
            <button type="button" onClick={reload}>
              Reload
            </button>
          </div>
        ) : (
          <Catalog products={products} />
        )}
      </div>
    </section>
  );
}
