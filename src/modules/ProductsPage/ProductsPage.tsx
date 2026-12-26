import { useEffect, useState } from 'react';
import type { Product } from '../../types';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getProducts } from '../../services/products';
import { ProductsList } from '../shared/components/ProductsList';
import { Loader } from '../shared/components/Loader';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import styles from './ProductsPage.module.scss';

type Props = {
  category: 'phones' | 'tablets' | 'accessories';
};

type SortType = 'age' | 'title' | 'price';
type PerPage = '4' | '8' | '16' | 'all';

export const ProductsPage = ({ category }: Props) => {
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retry, setRetry] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();
  const sortParam = searchParams.get('sort');
  const perPageParam = searchParams.get('perPage');
  const pageParam = Number(searchParams.get('page'));

  const initialSortType: SortType =
    sortParam === 'title' || sortParam === 'price' ? sortParam : 'age';

  const initialPerPage: PerPage =
    perPageParam === '4' || perPageParam === '8' || perPageParam === '16'
      ? perPageParam
      : 'all';

  const initialPage =
    Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const [sortType, setSortType] = useState<SortType>(initialSortType);
  const [perPage, setPerPage] = useState<PerPage>(initialPerPage);
  const [currentPage, setCurrentPage] = useState(initialPage);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(setProducts)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, [retry]);

  const categoryProducts = products.filter(
    product => product.category === category,
  );

  const sortedProducts = [...categoryProducts].sort((a, b) => {
    switch (sortType) {
      case 'age':
        return b.year - a.year;

      case 'title':
        return a.name.localeCompare(b.name);

      case 'price':
        return a.price - b.price;

      default:
        return 0;
    }
  });

  const totalPages =
    perPage === 'all' ? 1 : Math.ceil(sortedProducts.length / Number(perPage));

  const pageNumbers: (number | '...')[] = [];

  if (totalPages <= 5) {
    pageNumbers.push(...Array.from({ length: totalPages }, (_, i) => i + 1));
  } else {
    pageNumbers.push(1);
    if (currentPage > 3) {
      pageNumbers.push('...');
    }

    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);

    for (let page = startPage; page <= endPage; page++) {
      pageNumbers.push(page);
    }

    if (currentPage < totalPages - 2) {
      pageNumbers.push('...');
    }

    pageNumbers.push(totalPages);
  }

  // Для автоматичної корекції поточної сторінки, якщо кількість доступних сторінок зменшилася
  useEffect(() => {
    if (!isLoading && currentPage > totalPages) {
      setCurrentPage(totalPages);

      setSearchParams(currentParams => {
        if (totalPages === 1) {
          currentParams.delete('page');
        } else {
          currentParams.set('page', String(totalPages));
        }

        return currentParams;
      });
    }
  }, [currentPage, totalPages, isLoading, setSearchParams]);

  const firstIndex = (currentPage - 1) * Number(perPage);
  const lastIndex = currentPage * Number(perPage);

  const visibleProducts =
    perPage === 'all'
      ? sortedProducts
      : sortedProducts.slice(firstIndex, lastIndex);

  const pageTitle = {
    phones: 'Mobile phones',
    tablets: 'Tablets',
    accessories: 'Accessories',
  }[category];

  if (isLoading) {
    return (
      <div className={styles.page}>
        <Loader />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className={styles.page}>
        <ErrorMessage onRetry={() => setRetry(prev => prev + 1)} />
      </div>
    );
  }

  if (categoryProducts.length === 0) {
    return (
      <div className={styles.page}>
        <h1>{pageTitle} page</h1>
        <p>There are no {category} yet</p>
      </div>
    );
  }

  const changePage = (page: number) => {
    setCurrentPage(page);

    setSearchParams(currentParams => {
      if (page === 1) {
        currentParams.delete('page');
      } else {
        currentParams.set('page', String(page));
      }

      return currentParams;
    });
  };

  return (
    <div className={styles.page}>
      <button
        type="button"
        className={styles.page_backButton}
        onClick={() => {
          navigate('/');
        }}
      >
        <img src="./img/icons/Home.svg" alt="home" />
        <img
          className={styles.page_iconArrow}
          src="./img/icons/Arrow.svg"
          alt="back"
        />
        <span>{pageTitle === 'Mobile phones' ? 'Phones' : `${pageTitle}`}</span>
      </button>

      <h1 className={styles.page_title}>{pageTitle}</h1>

      <p className={styles.page_categoryAmount}>
        {sortedProducts.length} models
      </p>

      <div className={styles.page_filters}>
        <label className={styles.page_filter}>
          Sort by
          <select
            className={styles.page_selectItem}
            value={sortType}
            onChange={event => {
              const newSortType = event.target.value as SortType;

              setSortType(newSortType);
              setCurrentPage(1);

              setSearchParams(currentParams => {
                currentParams.set('sort', newSortType);

                currentParams.delete('page');

                return currentParams;
              });
            }}
          >
            <option value="age">Newest</option>
            <option value="title">Alphabetically</option>
            <option value="price">Cheapest</option>
          </select>
        </label>

        <label className={styles.page_filter}>
          Items per page
          <select
            className={styles.page_selectItem}
            value={perPage}
            onChange={event => {
              const newPerPage = event.target.value as PerPage;

              setPerPage(newPerPage);
              setCurrentPage(1);

              setSearchParams(currentParams => {
                currentParams.delete('page');

                if (newPerPage === 'all') {
                  currentParams.delete('perPage');
                } else {
                  currentParams.set('perPage', newPerPage);
                }

                return currentParams;
              });
            }}
          >
            <option value="4">4</option>
            <option value="8">8</option>
            <option value="16">16</option>
            <option value="all">All</option>
          </select>
        </label>
      </div>

      <ProductsList products={visibleProducts} />

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pagination_button}
            type="button"
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
          >
            <img
              className={`${styles.pagination_arrow} ${styles.pagination_prevArrow}`}
              src="./img/icons/Arrow.svg"
              alt="Previous page"
            />
          </button>

          {pageNumbers.map((page, index) =>
            page === '...' ? (
              <span key={`dots-${index}`} className={styles.pagination_dots}>
                ...
              </span>
            ) : (
              <button
                className={styles.pagination_button}
                key={page}
                type="button"
                disabled={currentPage === page}
                onClick={() => changePage(page)}
              >
                {page}
              </button>
            ),
          )}

          <button
            className={styles.pagination_button}
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => changePage(currentPage + 1)}
          >
            <img
              className={styles.pagination_arrow}
              src="./img/icons/Arrow.svg"
              alt="Next page"
            />
          </button>
        </div>
      )}
    </div>
  );
};
