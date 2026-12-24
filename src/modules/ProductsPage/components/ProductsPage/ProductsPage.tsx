import { useMemo } from 'react';
import classNames from 'classnames';
import { useSearchParams } from 'react-router-dom';

import styles from './ProductsPage.module.scss';
import { CategoryName } from '../../../shared/types/Product';
import { ProductList } from '../../../shared/components/ProductList';
import { sortBy } from '../../../shared/utils/products';
import { Sort, sortOptions } from '../../../shared/constants/SortOptions';
import { Loader } from '../../../shared/components/Loader';
import { perPageOptions } from '../../../shared/constants/PerPageOptions';
import { Pagination } from '../Pagination';
import { useProducts } from '../../../shared/hooks/useProducts';
import { ErrorMessage } from '../../../shared/components/ErrorMessage';
import { Breadcrumbs } from '../../../shared/components/Breadcrumbs';

export const ProductsPage = ({ category }: { category: CategoryName }) => {
  const { products: allProducts, isLoading, hasError, reload } = useProducts();
  const products = useMemo(() => {
    return allProducts.filter(product => product.category === category);
  }, [allProducts, category]);
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = (searchParams.get('sort') || 'age') as Sort;
  const perPage =
    perPageOptions.find(opt => opt === searchParams.get('perPage')) ?? 'all';

  const pageFromUrl = Number(searchParams.get('page')) || 1;
  const totalPages =
    perPage === 'all' ? 1 : Math.max(1, Math.ceil(products.length / +perPage));
  const currentPage = Math.min(Math.max(pageFromUrl, 1), totalPages);
  const start = (currentPage - 1) * +perPage;

  const categoryTitleRaw = category[0].toUpperCase() + category.slice(1);
  const categoryTitle =
    category === 'phones' ? 'Mobile phones' : categoryTitleRaw;
  const sortedProducts = useMemo(
    () => sortBy(products, sort),
    [products, sort],
  );
  const visibleProducts = () => {
    if (perPage === 'all') {
      return sortedProducts;
    } else {
      return sortedProducts.slice(start, start + +perPage);
    }
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);

    if (page <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }

    setSearchParams(params);
  };

  return (
    <div className={styles.category}>
      <h1 className={styles.category__pageName}>{categoryTitleRaw} page</h1>
      <div className={styles.category__location}>
        <Breadcrumbs category={category} />
      </div>

      {isLoading && (
        <div className={styles.category__notify}>
          <Loader />
        </div>
      )}
      {hasError && <ErrorMessage onReload={reload} />}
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
                    params.delete('page');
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
                  value={perPage}
                  onChange={e => {
                    const params = new URLSearchParams(searchParams);

                    if (e.target.value === 'all') {
                      params.delete('perPage');
                    } else {
                      params.set('perPage', e.target.value);
                    }

                    params.delete('page');

                    setSearchParams(params);
                  }}
                >
                  {perPageOptions.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <ProductList products={visibleProducts()} />
          </div>

          <div className={styles.category__pagination}>
            {totalPages > 1 && (
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};
