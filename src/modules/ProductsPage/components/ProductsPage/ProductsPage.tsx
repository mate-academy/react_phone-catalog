import { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { useSearchParams } from 'react-router-dom';

import styles from './ProductsPage.module.scss';
import { CategoryName, Product } from '../../../shared/types/Product';
import { getProducts } from '../../../shared/api/products';
import { ProductList } from '../../../shared/components/ProductList';
import { sortBy } from '../../../shared/utils/products';
import { Sort, sortOptions } from '../../../shared/constants/SortOptions';
import { Loader } from '../../../shared/components/Loader';

export const ProductsPage = ({ category }: { category: CategoryName }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = (searchParams.get('sort') || 'age') as Sort;
  // const perPage = searchParams.get('perPage') || null;

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(newProducts => {
        setProducts(
          newProducts.filter(product => product.category === category),
        );
      })
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, [category, retryCount]);

  const categoryTitleRaw = category[0].toUpperCase() + category.slice(1);
  const categoryTitle =
    category === 'phones' ? 'Mobile phones' : categoryTitleRaw;
  const sortedProducts = useMemo(
    () => sortBy(products, sort),
    [products, sort],
  );

  return (
    <div className={styles.category}>
      <h1 className={styles.category__pageName}>{categoryTitleRaw} page</h1>
      <div className={styles.category__location}>
        home {'>'} {categoryTitle}
      </div>

      {isLoading && (
        <div className={styles.category__notify}>
          <Loader />
        </div>
      )}
      {hasError && (
        <div className={styles.category__notify}>
          <h2 className={styles.category__notifyTitle}>Something went wrong</h2>
          <button
            className={styles.category__notifyButton}
            onClick={() => setRetryCount(prevRetryCount => prevRetryCount + 1)}
          >
            Reload
          </button>
        </div>
      )}
      {!isLoading && !hasError && products.length === 0 && (
        <h2 className={styles.category__notify}>There are no {category} yet</h2>
      )}

      {!isLoading && !hasError && products.length !== 0 && (
        <>
          <div className={styles.category__content}>
            <h2 className={styles.category__title}>{categoryTitle}</h2>
            <p className={styles.category__itemsCount}>
              {products.length} models
            </p>

            <div className={styles.category__sortContainer}>
              <div
                className={classNames(
                  styles.category__sortByContainer,
                  styles['category__sortByContainer--sort'],
                )}
              >
                <label
                  className={styles.category__sortByTitle}
                  htmlFor="sortBy"
                >
                  Sort by
                </label>
                <select
                  className={styles.category__sortBySelect}
                  name="sortBy"
                  id="sortBy"
                  value={sort}
                  onChange={e => {
                    const params = new URLSearchParams(searchParams);

                    params.set('sort', e.target.value);
                    setSearchParams(params);
                  }}
                >
                  {sortOptions.map(option => (
                    <option key={option.label} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div
                className={classNames(
                  styles.category__sortByContainer,
                  styles['category__sortByContainer--perPage'],
                )}
              >
                <label
                  className={styles.category__sortByTitle}
                  htmlFor="itemsOnPage"
                >
                  Items on page
                </label>
                <select
                  className={styles.category__sortBySelect}
                  name="itemsOnPage"
                  id="itemsOnPage"
                >
                  <option value="16">16</option>
                </select>
              </div>
            </div>

            <ProductList products={sortedProducts} />
          </div>

          <div className={styles.category__pagination}>1 2 3 4 5</div>
        </>
      )}
    </div>
  );
};
