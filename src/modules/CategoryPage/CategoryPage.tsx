import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { Loader } from '../../components/Loader';
import { Pagination } from '../../components/Pagination';
import { ProductsList } from '../../components/ProductsList';
import { Segmented } from '../../components/Segmented';
import { useCatalog } from '../../hooks/useCatalog';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  filterProductsByQuery,
  groupByModel,
  sortProducts,
} from '../../services/products';
import type { Category } from '../../types';
import styles from './CategoryPage.module.scss';

interface CategoryPageProps {
  /** Omit to search the whole catalog. */
  category?: Category;
  title: string;
  subtitle?: string;
}

const sortOptions = [
  { value: 'age', label: 'Newest' },
  { value: 'price', label: 'Price' },
  { value: 'title', label: 'Name' },
] as const;

const perPageOptions = [
  { value: '12', label: '12' },
  { value: '24', label: '24' },
  { value: 'all', label: 'All' },
] as const;

export const CategoryPage = ({
  category,
  title,
  subtitle,
}: CategoryPageProps) => {
  const { products, loading, error, reload } = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();

  const sort = searchParams.get('sort') || 'age';
  const query = searchParams.get('query') || '';
  const perPageParam = searchParams.get('perPage') || '12';
  const perPage = perPageParam === 'all' ? 'all' : Number(perPageParam) || 12;
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const [draft, setDraft] = useState(query);

  useDocumentTitle(title);

  useEffect(() => setDraft(query), [query]);

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);

    Object.entries(changes).forEach(([key, value]) => {
      if (value === null || value === '') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    if (draft === query) {
      return undefined;
    }

    const timer = window.setTimeout(
      () => update({ query: draft.trim() || null, page: null }),
      250,
    );

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft]);

  const models = useMemo(() => {
    const scoped = category
      ? products.filter(product => product.category === category)
      : products;

    return sortProducts(
      groupByModel(filterProductsByQuery(scoped, query)),
      sort,
    );
  }, [products, category, query, sort]);

  const total = models.length;
  const totalPages =
    perPage === 'all' ? 1 : Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(page, totalPages);

  const visible = useMemo(() => {
    if (perPage === 'all') {
      return models;
    }

    const start = (currentPage - 1) * perPage;

    return models.slice(start, start + perPage);
  }, [models, perPage, currentPage]);

  const changePage = (next: number) => {
    update({ page: next === 1 ? null : String(next) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`container page ${styles.page}`}>
      <header className={styles.heading}>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </header>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <Icon name="search" size={18} />
          <input
            type="search"
            placeholder={`Search ${title}`}
            value={draft}
            onChange={event => setDraft(event.target.value)}
            aria-label={`Search ${title}`}
          />
        </label>
        <div className={styles.filters}>
          <Segmented
            label="Sort by"
            value={sort as (typeof sortOptions)[number]['value']}
            options={[...sortOptions]}
            onChange={value =>
              update({ sort: value === 'age' ? null : value, page: null })
            }
          />
          <Segmented
            label="Items per page"
            value={String(perPage) as (typeof perPageOptions)[number]['value']}
            options={[...perPageOptions]}
            onChange={value =>
              update({ perPage: value === '12' ? null : value, page: null })
            }
          />
        </div>
      </div>

      {!loading && !error && (
        <p className={styles.count} aria-live="polite">
          {total} {total === 1 ? 'model' : 'models'}
          {query && <> for “{query}”</>}
        </p>
      )}

      {loading && <Loader count={8} />}

      {error && (
        <div className="empty-state">
          <h2>Something went wrong</h2>
          <p>We could not load the products.</p>
          <button type="button" className="btn btn-primary" onClick={reload}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && total === 0 && (
        <div className="empty-state">
          <h2>No results</h2>
          <p>Try a different search or clear the filters.</p>
          {query && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => update({ query: null, page: null })}
            >
              Clear search
            </button>
          )}
        </div>
      )}

      {!loading && !error && total > 0 && (
        <>
          <ProductsList products={visible} />
          {perPage !== 'all' && (
            <Pagination
              page={currentPage}
              perPage={perPage}
              total={total}
              onPageChange={changePage}
            />
          )}
        </>
      )}
    </div>
  );
};
