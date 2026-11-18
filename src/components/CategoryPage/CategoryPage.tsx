import React from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { CATEGORY_TITLES, isCategory } from '../../utils/categories';
import { capitalize } from '../../utils/capitalize';
import { Breadcrumbs } from '../Breadcrumbs';
import { Product } from '../../types/Product';
import {
  getCategoryProducts,
  getPaginatedProducts,
  getSortedProducts,
} from '../../utils/productsHelper';
import { ProductsList } from '../ProductsList';
import styles from './CategoryPage.module.scss';
import { Select } from '../Select';
import { DEFAULT_SORT, isSortType, SORT_OPTIONS } from '../../utils/sort';
import {
  DEFAULT_PER_PAGE,
  getVisiblePages,
  isPerPageType,
  PER_PAGE_OPTIONS,
} from '../../utils/pagination';
import { Pagination } from '../Pagination';

type Props = {
  products: Product[];
};
export const CategoryPage: React.FC<Props> = ({ products }) => {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  if (!isCategory(category)) {
    return <h1>Page not found</h1>;
  }

  const categoryProductsList = getCategoryProducts(products, category);
  const modelsCount = categoryProductsList.length;

  const sortParam = searchParams.get('sort');
  const sort = isSortType(sortParam) ? sortParam : DEFAULT_SORT;

  const perPageParam = searchParams.get('perPage');
  const perPage = isPerPageType(perPageParam) ? perPageParam : DEFAULT_PER_PAGE;

  // Pagination
  const isAllItems = perPage === DEFAULT_PER_PAGE;

  const pageParam = Number(searchParams.get('page')) || 1;
  const pagesCount = isAllItems ? 1 : Math.ceil(modelsCount / Number(perPage));
  const currentPage = Math.min(Math.max(pageParam, 1), pagesCount);
  const pages = getVisiblePages(currentPage, pagesCount);

  // Product List
  const sortedProducts = getSortedProducts(categoryProductsList, sort);
  const visibleProducts = isAllItems
    ? sortedProducts
    : getPaginatedProducts(sortedProducts, currentPage, Number(perPage));

  const handleSortChange = (newSort: string) => {
    const params = new URLSearchParams(searchParams);

    params.delete('page');

    if (newSort === DEFAULT_SORT) {
      params.delete('sort');
    } else {
      params.set('sort', newSort);
    }

    setSearchParams(params);
  };

  const handlePerPageChange = (newPerPage: string) => {
    const params = new URLSearchParams(searchParams);

    params.delete('page');

    if (newPerPage === DEFAULT_PER_PAGE) {
      params.delete('perPage');
    } else {
      params.set('perPage', newPerPage);
    }

    setSearchParams(params);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);

    if (newPage === 1) {
      params.delete('page');
    } else {
      params.set('page', newPage.toString());
    }

    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className={styles.page}>
      <Breadcrumbs category={capitalize(category)} />
      <h1 className={`title-h1 ${styles.title}`}>
        {CATEGORY_TITLES[category]}
      </h1>
      <p className={styles.count}>{modelsCount} models</p>

      {modelsCount === 0 ? (
        <p className={styles.empty}>There are no {category} yet</p>
      ) : (
        <>
          <div className={styles.filters}>
            <Select
              label="Sort by"
              options={SORT_OPTIONS}
              value={sort}
              onChange={handleSortChange}
            />
            <Select
              label="Items on page"
              options={PER_PAGE_OPTIONS}
              value={perPage}
              onChange={handlePerPageChange}
            />
          </div>
          <ProductsList products={visibleProducts} />

          {pagesCount > 1 && (
            <Pagination
              pages={pages}
              currentPage={currentPage}
              pagesCount={pagesCount}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </section>
  );
};
