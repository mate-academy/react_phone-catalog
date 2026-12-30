import { useState, useEffect } from 'react';
import { Product } from '../../types/Product';
import { getProducts } from '../../api/products';
import styles from './ProductsPage.module.scss';
import { Breadcrumbs } from '../Breadcrumbs';
import { useSearchParams } from 'react-router-dom';
import { Loader } from '../Loader';
import { ProductsList } from '../ProductsList';

type Props = {
  category: Product['category'];
  title: string;
  breadcrumbTitle: string;
};

export const ProductsPage = ({ category, title, breadcrumbTitle }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort') || 'age';
  const requestedPerPage = searchParams.get('perPage') || 'all';
  const [reloadCount, setReloadCount] = useState(0);

  const perPage = ['4', '8', '16', 'all'].includes(requestedPerPage)
    ? requestedPerPage
    : 'all';
  const sortedProducts = [...products].sort((first, second) => {
    switch (sort) {
      case 'title':
        return first.name.localeCompare(second.name);

      case 'price':
        return first.price - second.price;

      default:
        return second.year - first.year;
    }
  });

  const pageSize =
    perPage === 'all' ? Math.max(products.length, 1) : Number(perPage);

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / pageSize));

  const requestedPage = Number(searchParams.get('page') || '1');

  const currentPage = Number.isInteger(requestedPage)
    ? Math.min(Math.max(requestedPage, 1), totalPages)
    : 1;

  const startIndex = (currentPage - 1) * pageSize;

  const visibleProducts = sortedProducts.slice(
    startIndex,
    startIndex + pageSize,
  );

  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(loadedProducts => {
        if (!isActive) {
          return;
        }

        const categoryProducts = loadedProducts.filter(
          product => product.category === category,
        );

        setProducts(categoryProducts);
      })
      .catch(() => {
        if (isActive) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [category, reloadCount]);

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);

    if (page === 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }

    setSearchParams(params);
  };

  const firstPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));

  const pageNumbers = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => firstPage + index,
  );

  return (
    <div className={styles.page}>
      <Breadcrumbs title={breadcrumbTitle} />
      <h1 className={styles.title}>{title}</h1>

      {isLoading && <Loader label={`Loading ${category}...`} />}

      {!isLoading && hasError && (
        <div>
          <p>Something went wrong</p>
          <button
            type="button"
            onClick={() => setReloadCount(count => count + 1)}
          >
            Reload
          </button>
        </div>
      )}

      {!isLoading && !hasError && products.length === 0 && (
        <p>There are no {category} yet</p>
      )}

      {!isLoading && !hasError && products.length > 0 && (
        <>
          <p className={styles.count}>{products.length} models</p>
          <div className={styles.controls}>
            <label className={styles.control}>
              <span>Sort by</span>

              <select
                value={sort}
                onChange={event => {
                  const params = new URLSearchParams(searchParams);

                  params.set('sort', event.target.value);
                  params.delete('page');

                  setSearchParams(params);
                }}
              >
                <option value="age">Newest</option>
                <option value="title">Alphabetically</option>
                <option value="price">Cheapest</option>
              </select>
            </label>

            <label className={styles.control}>
              <span>Items on page</span>

              <select
                value={perPage}
                onChange={event => {
                  const params = new URLSearchParams(searchParams);
                  const value = event.target.value;

                  if (value === 'all') {
                    params.delete('perPage');
                  } else {
                    params.set('perPage', value);
                  }

                  params.delete('page');
                  setSearchParams(params);
                }}
              >
                <option value="4">4</option>
                <option value="8">8</option>
                <option value="16">16</option>
                <option value="all">All</option>
              </select>
            </label>
          </div>
          <div className={styles.products}>
            <ProductsList products={visibleProducts} />
          </div>
          {totalPages > 1 && (
            <nav aria-label="Pagination" className={styles.pagination}>
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                aria-label="Previous page"
              >
                <img
                  src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
                  alt=""
                  width={16}
                  height={16}
                  className={styles.previousIcon}
                />
              </button>

              {pageNumbers.map(page => (
                <button
                  key={page}
                  type="button"
                  aria-current={page === currentPage ? 'page' : undefined}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                aria-label="Next page"
              >
                <img
                  src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
                  alt=""
                  width={16}
                  height={16}
                />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
};
