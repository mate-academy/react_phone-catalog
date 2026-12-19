import { useSearchParams } from 'react-router-dom';
import { Category } from '../../types/Product';
import { Container } from '../../components/Container';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { PageTitle } from '../../components/PageTitle';
import { Select } from '../../components/Select';
import { ProductsList } from '../../components/ProductsList';
import { Pagination } from '../../components/Pagination';
import { Loader } from '../../components/Loader';
import { StatusMessage } from '../../components/StatusMessage';
import { useAsync } from '../../hooks/useAsync';
import { getProductsByCategory } from '../../utils/api';
import {
  DEFAULT_PER_PAGE,
  PER_PAGE_OPTIONS,
  SORT_OPTIONS,
  SortType,
  sortProducts,
} from '../../utils/products';
import styles from './CategoryPage.module.scss';

const TEXT: Record<Category, { title: string; crumb: string }> = {
  phones: { title: 'Mobile phones', crumb: 'Phones' },
  tablets: { title: 'Tablets', crumb: 'Tablets' },
  accessories: { title: 'Accessories', crumb: 'Accessories' },
};

export const CategoryPage = ({ category }: { category: Category }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, loading, error, reload } = useAsync(
    () => getProductsByCategory(category),
    [category],
  );

  const sort = (searchParams.get('sort') as SortType) || 'age';
  const perPage = searchParams.get('perPage') || DEFAULT_PER_PAGE;
  const rawPage = Number(searchParams.get('page')) || 1;

  const updateParams = (changes: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(changes).forEach(([key, value]) => {
      if (value === null) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    setSearchParams(params);
  };

  const sorted = data ? sortProducts(data, sort) : [];
  const itemsPerPage = perPage === 'all' ? sorted.length : Number(perPage);
  const totalPages = itemsPerPage ? Math.ceil(sorted.length / itemsPerPage) : 1;
  const page = Math.min(Math.max(rawPage, 1), Math.max(totalPages, 1));
  const visible =
    perPage === 'all'
      ? sorted
      : sorted.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const { title, crumb } = TEXT[category];

  return (
    <Container>
      <Breadcrumbs items={[{ label: crumb }]} />
      <PageTitle
        title={title}
        subtitle={data ? `${data.length} models` : undefined}
      />

      {loading && <Loader />}

      {error && (
        <StatusMessage
          title="Something went wrong"
          actionLabel="Reload"
          onAction={reload}
        />
      )}

      {data && data.length === 0 && (
        <StatusMessage title={`There are no ${category} yet`} />
      )}

      {data && data.length > 0 && (
        <>
          <div className={styles.controls}>
            <Select
              id="sort"
              label="Sort by"
              width={176}
              value={sort}
              options={SORT_OPTIONS}
              onChange={value =>
                updateParams({
                  sort: value === 'age' ? null : value,
                  page: null,
                })
              }
            />

            <Select
              id="perPage"
              label="Items on page"
              width={128}
              value={perPage}
              options={PER_PAGE_OPTIONS.map(option => ({
                value: option,
                label: option,
              }))}
              onChange={value =>
                updateParams({
                  perPage: value === DEFAULT_PER_PAGE ? null : value,
                  page: null,
                })
              }
            />
          </div>

          <div className={styles.list}>
            <ProductsList products={visible} />
          </div>

          {perPage !== 'all' && (
            <Pagination
              total={totalPages}
              current={page}
              onChange={value =>
                updateParams({ page: value === 1 ? null : String(value) })
              }
            />
          )}
        </>
      )}
    </Container>
  );
};
