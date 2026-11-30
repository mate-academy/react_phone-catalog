import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/products';
import { ErrorState } from '../components/ErrorState';
import { Loader } from '../components/Loader';
import { PageTitle } from '../components/PageTitle';
import { ProductsList } from '../components/ProductsList';
import type { Category, Product } from '../types/Product';
import { publicAsset } from '../publicAsset';
import styles from './CatalogPage.module.scss';

type Props = {
  title?: string;
  categoryLabel?: Category;
};

type SortOption = 'age' | 'title' | 'price';
type PerPageOption = 4 | 8 | 16 | 'all';

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'age', label: 'Newest' },
  { value: 'title', label: 'Alphabetically' },
  { value: 'price', label: 'Cheapest' },
];

const PER_PAGE_OPTIONS: PerPageOption[] = [4, 8, 16, 'all'];

function isSortOption(value: string | null): value is SortOption {
  return value === 'age' || value === 'title' || value === 'price';
}

function parsePerPage(value: string | null): PerPageOption {
  if (value === '4' || value === '8' || value === '16') {
    return Number(value) as 4 | 8 | 16;
  }

  return 'all';
}

function normalizePage(value: string | null): number {
  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }

  return Math.floor(parsed);
}

function getPaginationItems(currentPage: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const center = Math.min(Math.max(currentPage, 2), totalPages - 1);
  const pages = Array.from(
    new Set([1, center - 1, center, center + 1, totalPages]),
  );

  return pages.flatMap<number | string>((page, index) => {
    const distance = index === 0 ? 1 : page - pages[index - 1];

    if (distance === 2) {
      return [page - 1, page];
    }

    return distance > 2 ? [`gap-${page}`, page] : [page];
  });
}

export const CatalogPage: React.FC<Props> = ({
  title = 'Phones page',
  categoryLabel = 'phones',
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const sortParam = searchParams.get('sort');
  const sort = isSortOption(sortParam) ? sortParam : 'age';
  const perPage = parsePerPage(searchParams.get('perPage'));
  const currentPageFromUrl = normalizePage(searchParams.get('page'));
  const query = (searchParams.get('query') || '').trim().toLowerCase();

  useEffect(() => {
    let isMounted = true;

    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(data => {
        if (!isMounted) {
          return;
        }

        setProducts(data);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setHasError(true);
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }

        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [reloadKey]);

  const categoryProducts = useMemo(
    () => products.filter(product => product.category === categoryLabel),
    [products, categoryLabel],
  );

  const filteredProducts = useMemo(() => {
    if (!query) {
      return categoryProducts;
    }

    return categoryProducts.filter(product =>
      product.name.toLowerCase().includes(query),
    );
  }, [categoryProducts, query]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];

    list.sort((a, b) => {
      switch (sort) {
        case 'title':
          return a.name.localeCompare(b.name);
        case 'price':
          return a.price - b.price || a.name.localeCompare(b.name);
        case 'age':
        default:
          return b.year - a.year || b.id - a.id;
      }
    });

    return list;
  }, [filteredProducts, sort]);

  const totalPages =
    perPage === 'all'
      ? 1
      : Math.max(1, Math.ceil(sortedProducts.length / perPage));
  const currentPage = Math.min(currentPageFromUrl, totalPages);

  const visibleProducts = useMemo(() => {
    if (perPage === 'all') {
      return sortedProducts;
    }

    const start = (currentPage - 1) * perPage;

    return sortedProducts.slice(start, start + perPage);
  }, [sortedProducts, perPage, currentPage]);
  const hasNoResults =
    !isLoading &&
    !hasError &&
    categoryProducts.length > 0 &&
    filteredProducts.length === 0;

  useEffect(() => {
    if (isLoading || hasError) {
      return;
    }

    const next = new URLSearchParams(searchParams);
    let changed = false;

    if (sort === 'age') {
      if (next.has('sort')) {
        next.delete('sort');
        changed = true;
      }
    } else if (next.get('sort') !== sort) {
      next.set('sort', sort);
      changed = true;
    }

    if (perPage === 'all') {
      if (next.has('perPage')) {
        next.delete('perPage');
        changed = true;
      }
    } else if (next.get('perPage') !== String(perPage)) {
      next.set('perPage', String(perPage));
      changed = true;
    }

    if (currentPage <= 1 || perPage === 'all') {
      if (next.has('page')) {
        next.delete('page');
        changed = true;
      }
    } else if (next.get('page') !== String(currentPage)) {
      next.set('page', String(currentPage));
      changed = true;
    }

    if (changed) {
      setSearchParams(next, { replace: true });
    }
  }, [
    currentPage,
    hasError,
    isLoading,
    perPage,
    searchParams,
    setSearchParams,
    sort,
  ]);

  const setParam = (key: 'sort' | 'perPage' | 'page', value: string | null) => {
    const next = new URLSearchParams(searchParams);

    if (value === null) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setSearchParams(next);
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextSort = event.target.value as SortOption;
    const next = new URLSearchParams(searchParams);

    if (nextSort === 'age') {
      next.delete('sort');
    } else {
      next.set('sort', nextSort);
    }

    next.delete('page');
    setSearchParams(next);
  };

  const handlePerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextValue = event.target.value;
    const next = new URLSearchParams(searchParams);

    if (nextValue === 'all') {
      next.delete('perPage');
    } else {
      next.set('perPage', nextValue);
    }

    next.delete('page');
    setSearchParams(next);
  };

  const categoryTitle = categoryLabel[0].toUpperCase() + categoryLabel.slice(1);

  return (
    <div className="container">
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link className={styles.breadcrumbsLink} to="/">
          <img
            className={styles.homeIcon}
            src={publicAsset('img/home.png')}
            alt=""
            aria-hidden="true"
          />
          <span className="visuallyHidden">Home</span>
        </Link>
        <svg
          className={styles.breadcrumbsSep}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6.5 4.5L10 8L6.5 11.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={styles.breadcrumbsCurrent}>{categoryTitle}</span>
      </nav>

      <PageTitle className={styles.title}>{title}</PageTitle>
      <p className={styles.meta}>{categoryProducts.length} models</p>

      {isLoading && <Loader label={`Loading ${categoryLabel}...`} />}

      {hasError && (
        <ErrorState
          className={styles.state}
          message="Something went wrong."
          onAction={() => setReloadKey(key => key + 1)}
        />
      )}

      {!isLoading && !hasError && categoryProducts.length === 0 && (
        <p className={styles.state}>There are no {categoryLabel} yet</p>
      )}

      {hasNoResults && (
        <p className={styles.state}>
          There are no {categoryLabel} matching the query
        </p>
      )}

      {!isLoading && !hasError && filteredProducts.length > 0 && (
        <>
          <div className={styles.toolbar}>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Sort by</span>
              <select
                className={styles.select}
                value={sort}
                onChange={handleSortChange}
              >
                {SORT_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className={`${styles.field} ${styles.fieldSmall}`}>
              <span className={styles.fieldLabel}>Items on page</span>
              <select
                className={styles.select}
                value={String(perPage)}
                onChange={handlePerPageChange}
              >
                {PER_PAGE_OPTIONS.map(option => (
                  <option key={String(option)} value={String(option)}>
                    {option === 'all' ? 'All' : option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <ProductsList products={visibleProducts} />

          {totalPages > 1 && (
            <nav
              className={styles.pagination}
              aria-label={`${categoryTitle} pagination`}
            >
              <button
                className={`${styles.pageBtn} ${styles.pageArrow} ${styles.pageArrowPrev}`}
                type="button"
                onClick={() =>
                  setParam(
                    'page',
                    currentPage - 1 <= 1 ? null : String(currentPage - 1),
                  )
                }
                disabled={currentPage === 1}
              >
                <span className="visuallyHidden">Previous page</span>
              </button>

              {getPaginationItems(currentPage, totalPages).map(page =>
                typeof page === 'number' ? (
                  <button
                    key={page}
                    className={
                      page === currentPage
                        ? `${styles.pageBtn} ${styles.pageBtnActive}`
                        : styles.pageBtn
                    }
                    type="button"
                    aria-current={page === currentPage ? 'page' : undefined}
                    onClick={() =>
                      setParam('page', page === 1 ? null : String(page))
                    }
                  >
                    {page}
                  </button>
                ) : (
                  <span
                    key={page}
                    className={styles.pageGap}
                    aria-hidden="true"
                  >
                    …
                  </span>
                ),
              )}

              <button
                className={`${styles.pageBtn} ${styles.pageArrow} ${styles.pageArrowNext}`}
                type="button"
                onClick={() => setParam('page', String(currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <span className="visuallyHidden">Next page</span>
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
};
