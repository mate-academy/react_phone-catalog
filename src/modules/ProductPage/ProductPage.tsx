import { Navigate, useLocation } from 'react-router-dom';

import {
  Breadcrumbs,
  Container,
  ErrorState,
  Loader,
  Pagination,
  ProductsList,
  Select,
} from '@shared/components';
import { CATEGORY_CONFIG, isValidCategory } from '@shared/constants/categories';

import { PER_PAGE_OPTIONS, type PerPage } from './constants/perPageOptions';
import { SORT_OPTIONS, type SortBy } from './constants/sortOptions';
import { useCatalog } from './hooks/useCatalog';

import s from './ProductPage.module.scss';

export const ProductPage = () => {
  const { pathname } = useLocation();
  const category = pathname.replace('/', '');

  const {
    products,
    isLoading,
    isError,
    refetch,
    totalCount,
    sortBy,
    perPage,
    currentPage,
    totalPages,
    handlePageChange,
    handlePerPageChange,
    handleSortChange,
  } = useCatalog(category);

  if (!isValidCategory(category)) {
    return <Navigate to="/404" replace />;
  }

  const { title } = CATEGORY_CONFIG[category];

  return (
    <Container>
      <div className={s.breadcrumbsWrapper}>
        <Breadcrumbs items={[{ label: title }]} />
      </div>

      <section className={s.products}>
        <h1 className={s.productTitle}>{title} page</h1>

        {isLoading && <Loader />}

        {!isLoading && isError && <ErrorState onRetry={refetch} />}

        {!isLoading && !isError && totalCount === 0 && (
          <p>There are no {category} yet</p>
        )}

        {!isLoading && !isError && totalCount > 0 && (
          <>
            <p className={s.productCount}>{totalCount} models</p>

            <div className={s.catalogControls}>
              <div className={s.sortControl}>
                <Select<SortBy>
                  label="Sort by"
                  options={SORT_OPTIONS}
                  value={sortBy}
                  onChange={handleSortChange}
                />
              </div>

              <div className={s.perPageControl}>
                <Select<PerPage>
                  label="Items on page"
                  options={PER_PAGE_OPTIONS}
                  value={perPage}
                  onChange={handlePerPageChange}
                />
              </div>
            </div>

            <div className={s.catalog}>
              <ProductsList products={products} />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </>
        )}
      </section>
    </Container>
  );
};
