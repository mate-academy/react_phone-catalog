import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styles from './ProductsPage.module.scss';
import { getProductsByCategory, Category } from '@/api/products';
import { Product } from '@/types/Product';
import { Loader } from '@/modules/shared/components/Loader';
import { ProductsList } from '@/modules/shared/components/ProductsList/ProductList';
import { Breadcrumbs } from '@/modules/shared/components/Breadcrumbs';
import { ProductsControls } from '@/modules/ProductsPage/components/ProductsControls';
import { Pagination } from '@/modules/shared/components/Pagination';
import { useStore } from '../shared/context/StoreContext';
import {
  CATEGORY_LABELS,
  MAX_VISIBLE_PAGES,
  PER_PAGE_OPTIONS,
  PerPageOption,
  SORT_OPTIONS,
  SortOption,
  VALID_PER_PAGE,
  VALID_SORTS,
} from '@/modules/shared/constants';

interface ProductsPageProps {
  category: Category;
  pageTitle: 'Accessories' | 'Mobile phones' | 'Tablets';
  emptyMessage:
    | 'There are no accessories yet'
    | 'There are no phones yet'
    | 'There are no tablets yet';
}

export const ProductsPage = ({
  category,
  pageTitle,
  emptyMessage,
}: ProductsPageProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const { yearByKey } = useStore();

  const getProductYear = useCallback(
    (item: Product): number => {
      if (typeof item.year === 'number') {
        return item.year;
      }

      const key = item.itemId ?? String(item.id);

      return yearByKey.get(key) ?? yearByKey.get(String(item.id)) ?? 0;
    },
    [yearByKey],
  );

  const rawSort = searchParams.get('sort');
  const sort: SortOption =
    rawSort && VALID_SORTS.has(rawSort as SortOption)
      ? (rawSort as SortOption)
      : 'age';

  const rawPerPage = searchParams.get('perPage');
  const perPage: PerPageOption =
    rawPerPage && VALID_PER_PAGE.has(rawPerPage as PerPageOption)
      ? (rawPerPage as PerPageOption)
      : 'all';

  const rawPage = Number(searchParams.get('page'));
  const currentPage = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const loadProducts = useCallback(
    async (isCancelledRef?: { current: boolean }) => {
      setIsLoading(true);
      setHasError(false);

      try {
        const data = await getProductsByCategory(category);

        if (!isCancelledRef?.current) {
          setProducts(data);
        }
      } catch {
        if (!isCancelledRef?.current) {
          setHasError(true);
        }
      } finally {
        if (!isCancelledRef?.current) {
          setIsLoading(false);
        }
      }
    },
    [category],
  );

  useEffect(() => {
    const cancelRef = { current: false };

    void loadProducts(cancelRef);

    return () => {
      cancelRef.current = true;
    };
  }, [loadProducts]);

  const updateParams = useCallback(
    (next: { sort?: SortOption; perPage?: PerPageOption; page?: number }) => {
      setSearchParams(prev => {
        const params = new URLSearchParams(prev);

        if (next.sort !== undefined) {
          params.set('sort', next.sort);
        }

        if (next.perPage !== undefined) {
          if (next.perPage === 'all') {
            params.delete('perPage');
          } else {
            params.set('perPage', next.perPage);
          }
        }

        if (next.page !== undefined) {
          if (next.page <= 1) {
            params.delete('page');
          } else {
            params.set('page', String(next.page));
          }
        }

        return params;
      });
    },
    [setSearchParams],
  );

  const getProductPrice = (item: Product): number =>
    item.price ?? item.priceDiscount ?? item.priceRegular ?? 0;

  const sortedProducts = useMemo(() => {
    const copy = [...products];

    switch (sort) {
      case 'title':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case 'price':
        return copy.sort((a, b) => getProductPrice(a) - getProductPrice(b));
      case 'age':
      default:
        return copy.sort((a, b) => getProductYear(b) - getProductYear(a));
    }
  }, [products, sort, getProductYear]);

  const itemsPerPage =
    perPage === 'all' ? sortedProducts.length : Number(perPage);

  const totalPages =
    perPage === 'all' || itemsPerPage <= 0
      ? 1
      : Math.ceil(sortedProducts.length / itemsPerPage);

  const safePage = Math.min(currentPage, totalPages);

  const pageNumbers = useMemo(() => {
    if (totalPages <= MAX_VISIBLE_PAGES) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    let start = Math.max(1, safePage - 1);
    let end = start + MAX_VISIBLE_PAGES - 1;

    if (end > totalPages) {
      end = totalPages;
      start = end - MAX_VISIBLE_PAGES + 1;
    }

    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  }, [safePage, totalPages]);

  const visibleProducts = useMemo(() => {
    if (perPage === 'all') {
      return sortedProducts;
    }

    const start = (safePage - 1) * itemsPerPage;

    return sortedProducts.slice(start, start + itemsPerPage);
  }, [sortedProducts, perPage, safePage, itemsPerPage]);

  return (
    <section className={styles.productspage}>
      <Breadcrumbs
        items={[{ label: CATEGORY_LABELS[category], to: `/${category}` }]}
      />

      <h1 className={styles.productspage__title}>{pageTitle}</h1>

      {isLoading && <Loader />}

      {!isLoading && hasError && (
        <div className={styles.productspage__error}>
          <p>Something went wrong</p>
          <button type="button" onClick={() => void loadProducts()}>
            Reload
          </button>
        </div>
      )}

      {!isLoading && !hasError && products.length === 0 && (
        <p className={styles.productspage__empty}>{emptyMessage}</p>
      )}

      {!isLoading && !hasError && products.length > 0 && (
        <div className={styles.productspage__content}>
          <p className={styles.productspage__count}>{products.length} models</p>

          <ProductsControls
            sort={sort}
            sortOptions={SORT_OPTIONS}
            onSortChange={nextSort => updateParams({ sort: nextSort, page: 1 })}
            perPage={perPage}
            perPageOptions={PER_PAGE_OPTIONS}
            onPerPageChange={nextPerPage =>
              updateParams({ perPage: nextPerPage, page: 1 })
            }
          />

          <ProductsList
            key={`${category}-${sort}-${perPage}-${safePage}`}
            products={visibleProducts}
          />

          {perPage !== 'all' && (
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              pageNumbers={pageNumbers}
              onPageChange={nextPage => updateParams({ page: nextPage })}
            />
          )}
        </div>
      )}
    </section>
  );
};
