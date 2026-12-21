import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';
import { ProductsList } from '../../components/ProductsList/ProductsList';

import type { Product, RawProduct } from '../../types/product';

import { load, normalizeProduct } from '../../utils/products';

type Props = {
  type: 'phones' | 'tablets' | 'accessories';
};

export const Catalog = ({ type }: Props) => {
  const [params, setParams] = useSearchParams();

  const [all, setAll] = useState<Product[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(false);

    load<RawProduct[]>('api/products.json')
      .then(data => {
        const products = data
          .map(normalizeProduct)
          .filter(product => product.category === type);

        setAll(products);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [type]);

  const sort = params.get('sort') || 'age';
  const per = params.get('perPage') || 'all';
  const page = Math.max(1, Number(params.get('page') || 1));

  const sorted = useMemo(
    () =>
      [...all].sort((a, b) =>
        sort === 'title'
          ? a.name.localeCompare(b.name)
          : sort === 'price'
            ? a.price - b.price
            : (b.year || 0) - (a.year || 0),
      ),
    [all, sort],
  );

  const size = per === 'all' ? sorted.length : Number(per);

  const pages = Math.max(1, Math.ceil(sorted.length / (size || 1)));

  const shown =
    per === 'all' ? sorted : sorted.slice((page - 1) * size, page * size);

  const label = type[0].toUpperCase() + type.slice(1);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);

    if (
      value === 'all' ||
      (key === 'page' && value === '1') ||
      (key === 'sort' && value === 'age')
    ) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    if (key === 'perPage') {
      next.delete('page');
    }

    setParams(next);
  };

  return (
    <main className="container page">
      <Breadcrumb items={[{ label }]} />

      <h1>{label} page</h1>

      <p className="muted">{all.length} models</p>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <div>
          Something went wrong.
          <button onClick={() => location.reload()}>Reload</button>
        </div>
      ) : all.length === 0 ? (
        <p>There are no {type} yet</p>
      ) : (
        <>
          <div className="catalog-filters">
            <div className="catalog-filter catalog-filter--sort">
              <label htmlFor="sort-select">Sort by</label>

              <select
                id="sort-select"
                className="catalog-select catalog-select--sort"
                value={sort}
                onChange={event => update('sort', event.target.value)}
              >
                <option value="age">Newest</option>
                <option value="title">Alphabetically</option>
                <option value="price">Cheapest</option>
              </select>
            </div>

            <div className="catalog-filter catalog-filter--per-page">
              <label htmlFor="per-page-select">Items on page</label>

              <select
                id="per-page-select"
                className="catalog-select catalog-select--per-page"
                value={per}
                onChange={event => update('perPage', event.target.value)}
              >
                {['4', '8', '16', 'all'].map(value => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="catalog-products">
            <ProductsList products={shown} />
          </div>

          {per !== 'all' && pages > 1 && (
            <div className="pagination">
              <button
                disabled={page <= 1}
                onClick={() => update('page', String(page - 1))}
              >
                ‹
              </button>

              {Array.from({ length: pages }, (_, index) => (
                <button
                  className={page === index + 1 ? 'current' : ''}
                  key={index}
                  onClick={() => update('page', String(index + 1))}
                >
                  {index + 1}
                </button>
              ))}

              <button
                disabled={page >= pages}
                onClick={() => update('page', String(page + 1))}
              >
                ›
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
};
