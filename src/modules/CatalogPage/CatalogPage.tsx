import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Category, Product, SortType } from '../shared/types';
import { getProductsByCategory } from '../shared/api/products';
import { sortProducts } from '../shared/utils/sortProducts';
import { filterByQuery } from '../shared/utils/productSelections';
import { getSearchWith, SearchParams } from '../shared/utils/searchHelper';
import { CATEGORY_NAMES, CATEGORY_TITLES } from '../shared/utils/categories';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { Loader } from '../shared/components/Loader';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import { Message } from '../shared/components/Message';
import { ProductsList } from '../shared/components/ProductsList';
import { Pagination } from '../shared/components/Pagination';
import { CatalogControls } from './components/CatalogControls';
import {
  DEFAULT_PER_PAGE,
  DEFAULT_SORT,
  PER_PAGE_OPTIONS,
  SORT_OPTIONS,
} from './constants';
import styles from './CatalogPage.module.scss';

type Props = {
  category: Category;
};

const isValidSort = (value: string | null): value is SortType =>
  SORT_OPTIONS.some(option => option.value === value);

const isValidPerPage = (value: string | null): value is string =>
  PER_PAGE_OPTIONS.some(option => option.value === value);

export const CatalogPage: React.FC<Props> = ({ category }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const sortParam = searchParams.get('sort');
  const perPageParam = searchParams.get('perPage');
  const sort = isValidSort(sortParam) ? sortParam : DEFAULT_SORT;
  const perPage = isValidPerPage(perPageParam)
    ? perPageParam
    : DEFAULT_PER_PAGE;
  const query = searchParams.get('query') || '';
  const pageParam = Number(searchParams.get('page')) || 1;

  const loadProducts = useCallback(() => {
    setIsLoading(true);
    setHasError(false);

    getProductsByCategory(category)
      .then(setProducts)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, [category]);

  useEffect(loadProducts, [loadProducts]);

  const visibleProducts = useMemo(
    () => sortProducts(filterByQuery(products, query), sort),
    [products, query, sort],
  );

  const itemsPerPage =
    perPage === 'all' ? visibleProducts.length : Number(perPage);
  const totalPages = Math.max(
    1,
    Math.ceil(visibleProducts.length / (itemsPerPage || 1)),
  );
  const currentPage = Math.min(Math.max(pageParam, 1), totalPages);
  const firstIndex = (currentPage - 1) * itemsPerPage;
  const pageProducts = visibleProducts.slice(
    firstIndex,
    firstIndex + itemsPerPage,
  );

  const updateSearch = (params: SearchParams) => {
    setSearchParams(getSearchWith(searchParams, params));
  };

  const handleSortChange = (value: string) => {
    updateSearch({ sort: value, page: null });
  };

  const handlePerPageChange = (value: string) => {
    updateSearch({
      perPage: value === DEFAULT_PER_PAGE ? null : value,
      page: null,
    });
  };

  const handlePageChange = (page: number) => {
    updateSearch({ page: page === 1 ? null : String(page) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }

    if (hasError) {
      return <ErrorMessage onReload={loadProducts} />;
    }

    if (!products.length) {
      return <Message text={`There are no ${category} yet`} />;
    }

    return (
      <>
        <CatalogControls
          sort={sort}
          perPage={perPage}
          onSortChange={handleSortChange}
          onPerPageChange={handlePerPageChange}
        />

        {visibleProducts.length ? (
          <ProductsList products={pageProducts} />
        ) : (
          <Message text={`There are no ${category} matching the query`} />
        )}

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </>
    );
  };

  return (
    <div className={styles.page}>
      <Breadcrumbs items={[{ label: CATEGORY_NAMES[category] }]} />

      <div className={styles.heading}>
        <h1 className={styles.title}>{CATEGORY_TITLES[category]}</h1>
        {!isLoading && !hasError && (
          <p className={styles.count}>{visibleProducts.length} models</p>
        )}
      </div>

      {renderContent()}
    </div>
  );
};
