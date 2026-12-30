import { useEffect, useMemo, useRef } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import { Product } from '../../../../types/types';
import { ProductsList } from '../../../shared/components/ProductsList';
import styles from './Catalog.module.scss';

type Props = {
  products: Product[];
};

type SortBy = 'age' | 'title' | 'price';
type PerPage = '4' | '8' | '16' | 'all';

const allowedSorts: SortBy[] = ['age', 'title', 'price'];
const allowedPageSizes: PerPage[] = ['4', '8', '16', 'all'];

export function Catalog({ products }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const paginationRef = useRef<HTMLElement>(null);
  const sortParam = searchParams.get('sort');
  const sortBy: SortBy = allowedSorts.includes(sortParam as SortBy)
    ? (sortParam as SortBy)
    : 'age';
  const perPageParam = searchParams.get('perPage');
  const perPage: PerPage = allowedPageSizes.includes(perPageParam as PerPage)
    ? (perPageParam as PerPage)
    : 'all';
  const requestedPage = Number(searchParams.get('page'));
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      if (sortBy === 'title') {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === 'price') {
        return a.price - b.price;
      }

      return b.year - a.year;
    });
  }, [products, sortBy]);

  const pageSize = perPage === 'all' ? sortedProducts.length : Number(perPage);
  const pageCount =
    pageSize > 0 ? Math.ceil(sortedProducts.length / pageSize) : 0;
  const currentPage = pageCount ? Math.min(page, pageCount) : 1;
  const startIndex = perPage === 'all' ? 0 : (currentPage - 1) * pageSize;
  const visibleProducts = sortedProducts.slice(
    startIndex,
    startIndex + pageSize,
  );

  useEffect(() => {
    const pagination = paginationRef.current;
    const activeButton = pagination?.querySelector<HTMLElement>(
      '[aria-current="page"]',
    );

    if (pagination && activeButton) {
      pagination.scrollLeft =
        activeButton.offsetLeft -
        (pagination.clientWidth - activeButton.offsetWidth) / 2;
    }
  }, [currentPage, pageCount]);

  const updateParams = (updates: Record<string, string | null>) => {
    const nextParams = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    });

    setSearchParams(nextParams);
  };

  const changePage = (nextPage: number) => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    updateParams({ page: nextPage === 1 ? null : String(nextPage) });
  };

  if (products.length === 0) {
    const category = pathname.slice(1);

    return (
      <p className={styles['catalog-list__empty']}>
        There are no {category} yet
      </p>
    );
  }

  return (
    <section className={styles['catalog-list']} aria-label="Products">
      <div className={styles['catalog-list__controls']}>
        <label className={styles['catalog-list__control']}>
          <span>Sort by</span>
          <select
            value={sortBy}
            onChange={event =>
              updateParams({
                sort: event.target.value,
                page: null,
              })
            }
          >
            <option value="age">Newest</option>
            <option value="title">Alphabetically</option>
            <option value="price">Cheapest</option>
          </select>
        </label>

        <label className={styles['catalog-list__control']}>
          <span>Items on page</span>
          <select
            value={perPage}
            onChange={event =>
              updateParams({
                perPage:
                  event.target.value === 'all' ? null : event.target.value,
                page: null,
              })
            }
          >
            <option value="4">4</option>
            <option value="8">8</option>
            <option value="16">16</option>
            <option value="all">all</option>
          </select>
        </label>
      </div>

      <ProductsList products={visibleProducts} />

      {perPage !== 'all' && pageCount > 1 && (
        <nav
          ref={paginationRef}
          className={styles['catalog-list__pagination']}
          aria-label="Pagination"
        >
          <button
            type="button"
            className={styles['catalog-list__page-arrow']}
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
            aria-label="Previous page"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map(
            number => (
              <button
                type="button"
                aria-current={currentPage === number ? 'page' : undefined}
                className={
                  currentPage === number ? styles['is-active'] : undefined
                }
                key={number}
                onClick={() => changePage(number)}
              >
                {number}
              </button>
            ),
          )}
          <button
            type="button"
            className={styles['catalog-list__page-arrow']}
            disabled={currentPage === pageCount}
            onClick={() => changePage(currentPage + 1)}
            aria-label="Next page"
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </nav>
      )}
    </section>
  );
}
