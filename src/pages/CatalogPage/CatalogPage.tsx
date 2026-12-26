import { useState } from 'react';
import { Link } from 'react-router-dom';

import { ProductCard } from '../../components/ProductCard/ProductCard';
import { useProducts } from '../../context/ProductsContext';

import type { Category } from '../../data/products';

import levo from '../../assets/Icons/levo.svg';
import pravo from '../../assets/Icons/pravo.svg';

import './CatalogPage.scss';

type SortBy = 'newest' | 'alphabetically' | 'cheapest';

type Props = {
  title: string;
  category: Category;
};

export const CatalogPage = ({ title, category }: Props) => {
  const { products, loading, error } = useProducts();

  const [sortBy, setSortBy] = useState<SortBy>('newest');
  const [itemsPerPage, setItemsPerPage] = useState('16');
  const [currentPage, setCurrentPage] = useState(1);

  const categoryProducts = products.filter(
    product => product.category === category,
  );

  const sortedProducts = [...categoryProducts];

  switch (sortBy) {
    case 'newest':
      sortedProducts.sort((a, b) => b.year - a.year);
      break;

    case 'alphabetically':
      sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case 'cheapest':
      sortedProducts.sort((a, b) => a.price - b.price);
      break;
  }

  const pageSize =
    itemsPerPage === 'all'
      ? Math.max(categoryProducts.length, 1)
      : Number(itemsPerPage);

  const totalPages = Math.ceil(categoryProducts.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const visibleProducts = sortedProducts.slice(
    startIndex,
    startIndex + pageSize,
  );

  const changePage = (page: number) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="home catalog-page">
      <div className="catalog-page__breadcrumbs">
        <Link to="/" aria-label="Home">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M3 10L12 3L21 10V21H3Z" />
            <path d="M9 21V14H15V21" />
          </svg>
        </Link>

        <img src={pravo} alt="" />

        <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
      </div>

      <h1 className="catalog-page__title">{title}</h1>

      <p className="catalog-page__count">{categoryProducts.length} models</p>

      <div className="catalog-page__filters">
        <label className="catalog-page__filter">
          <span>Sort by</span>

          <select
            className="catalog-page__select"
            value={sortBy}
            onChange={event => {
              setSortBy(event.target.value as SortBy);
              setCurrentPage(1);
            }}
          >
            <option value="newest">Newest</option>

            <option value="alphabetically">Alphabetically</option>

            <option value="cheapest">Cheapest</option>
          </select>
        </label>

        <label className="catalog-page__filter">
          <span>Items on page</span>

          <select
            className="catalog-page__select"
            value={itemsPerPage}
            onChange={event => {
              setItemsPerPage(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="4">4</option>
            <option value="8">8</option>
            <option value="16">16</option>
            <option value="all">All</option>
          </select>
        </label>
      </div>

      {visibleProducts.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="cartphones">
          {visibleProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="catalog-page__pagination">
          <button
            className="catalog-page__arrow"
            type="button"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
          >
            <img src={levo} alt="" />
          </button>

          <div className="catalog-page__pages">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              page => (
                <button
                  key={page}
                  type="button"
                  className={
                    page === currentPage
                      ? 'catalog-page__page catalog-page__page--active'
                      : 'catalog-page__page'
                  }
                  aria-current={page === currentPage ? 'page' : undefined}
                  onClick={() => changePage(page)}
                >
                  {page}
                </button>
              ),
            )}
          </div>

          <button
            className="catalog-page__arrow"
            type="button"
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={() => changePage(currentPage + 1)}
          >
            <img src={pravo} alt="" />
          </button>
        </div>
      )}
    </div>
  );
};
