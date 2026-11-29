import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import type { Product, ProductCategory } from '../../../../types/product';

import { ProductsList } from '../../../../components/ProductsList';
import { Breadcrumbs } from '../../../../components/Breadcrumbs';
import { Pagination } from '../../../../components/Pagination';
import { Loader } from '../../../../components/Loader';

import styles from './CategoryPage.module.scss';

import { BASE_URL } from '../../../../constants/config';

interface Props {
  category: ProductCategory;
}

const pageTitles: Record<ProductCategory, string> = {
  phones: 'Mobile Phones',
  tablets: 'Tablets',
  accessories: 'Accessories',
};

const fetchProducts = (): Promise<Product[]> => {
  return fetch(`${BASE_URL}api/products.json`).then(response => {
    if (!response.ok) {
      throw new Error('Failed to load products');
    }

    return response.json();
  });
};

export const CategoryPage = ({ category }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadCount, setReloadCount] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();

  const sortBy = searchParams.get('sort') || 'age';
  const itemsPerPage = searchParams.get('perPage') || 'all';
  const currentPage = Number(searchParams.get('page')) || 1;

  const changePage = (page: number) => {
    const params = new URLSearchParams(searchParams);

    if (page === 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }

    setSearchParams(params);
  };

  const changeSort = (sort: string) => {
    const params = new URLSearchParams(searchParams);

    params.set('sort', sort);
    params.delete('page');

    setSearchParams(params);
  };

  const changeItemsPerPage = (value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value === 'all') {
      params.delete('perPage');
    } else {
      params.set('perPage', value);
    }

    params.delete('page');

    setSearchParams(params);
  };

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);

    fetchProducts()
      .then(data => {
        setProducts(data);
      })
      .catch(() => {
        setHasError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [reloadCount]);

  const loadProducts = () => {
    setReloadCount(count => count + 1);
  };

  const filteredProducts = products.filter(
    product => product.category === category,
  );

  const sortedProducts = [...filteredProducts];

  if (sortBy === 'age') {
    sortedProducts.sort((a, b) => b.year - a.year);
  }

  if (sortBy === 'alphabetically') {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy === 'cheapest') {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  const totalPages =
    itemsPerPage === 'all'
      ? 1
      : Math.ceil(sortedProducts.length / Number(itemsPerPage));

  const startIndex = (currentPage - 1) * Number(itemsPerPage);

  const visibleProducts =
    itemsPerPage === 'all'
      ? sortedProducts
      : sortedProducts.slice(startIndex, startIndex + Number(itemsPerPage));

  const emptyMessage = `There are no ${category} yet`;

  const shouldShowPagination =
    !isLoading &&
    !hasError &&
    filteredProducts.length > 0 &&
    itemsPerPage !== 'all' &&
    totalPages > 1;

  return (
    <section className={styles.categoryPage}>
      <Breadcrumbs items={[{ label: pageTitles[category] }]} />

      <h1 className={styles.title}>{pageTitles[category]}</h1>

      <p className={styles.count}>{filteredProducts.length} models</p>

      <div className={styles.controls}>
        <div className={styles.field}>
          <label htmlFor="sortBy" className={styles.label}>
            Sort by
          </label>

          <select
            id="sortBy"
            className={styles.select}
            value={sortBy}
            onChange={event => {
              changeSort(event.target.value);
            }}
          >
            <option value="age">Newest</option>
            <option value="alphabetically">Alphabetically</option>
            <option value="cheapest">Cheapest</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="itemsPerPage" className={styles.label}>
            Items on page
          </label>
          <select
            id="itemsPerPage"
            className={styles.select}
            value={itemsPerPage}
            onChange={event => changeItemsPerPage(event.target.value)}
          >
            <option value="4">4</option>
            <option value="8">8</option>
            <option value="16">16</option>
            <option value="all">All</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : hasError ? (
        <div className={styles.error}>
          <p role="alert">Something went wrong</p>

          <button type="button" onClick={loadProducts}>
            Reload
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <ProductsList products={visibleProducts} />
      )}

      {shouldShowPagination && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={changePage}
        />
      )}
    </section>
  );
};
