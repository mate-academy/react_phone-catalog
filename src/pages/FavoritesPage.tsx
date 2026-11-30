import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/products';
import { ErrorState } from '../components/ErrorState';
import { Loader } from '../components/Loader';
import { PageTitle } from '../components/PageTitle';
import { ProductsList } from '../components/ProductsList';
import { useFavorites } from '../contexts/FavoritesContext';
import type { Product } from '../types/Product';
import { publicAsset } from '../publicAsset';
import styles from './FavoritesPage.module.scss';

export const FavoritesPage: React.FC = () => {
  const { favoriteIds } = useFavorites();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    getProducts()
      .then(data => {
        if (!isMounted) {
          return;
        }

        setProducts(data);
        setHasError(false);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setHasError(true);
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }

        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [reloadKey]);

  const favoriteProducts = useMemo(() => {
    if (!favoriteIds.length) {
      return [];
    }

    const ids = new Set(favoriteIds);

    return products.filter(product => ids.has(product.itemId));
  }, [favoriteIds, products]);

  return (
    <div className="container">
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link className={styles.breadcrumbsLink} to="/">
          <img
            className={styles.homeIcon}
            src={publicAsset('img/home.png')}
            alt=""
            aria-hidden="true"
          />
          <span className="visuallyHidden">Home</span>
        </Link>
        <svg
          className={styles.breadcrumbsSep}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6.5 4.5L10 8L6.5 11.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={styles.breadcrumbsCurrent}>Favourites</span>
      </nav>

      <PageTitle className={styles.title}>Favourites</PageTitle>

      {isLoading && <Loader label="Loading favorites..." />}
      {hasError && (
        <ErrorState
          message="Something went wrong. Please reload the page."
          onAction={() => setReloadKey(key => key + 1)}
        />
      )}

      {favoriteIds.length === 0 ? (
        <p className={styles.state}>No favorite products yet.</p>
      ) : !isLoading && !hasError ? (
        <>
          <p className={styles.meta}>{favoriteProducts.length} items</p>

          <ProductsList products={favoriteProducts} className={styles.grid} />
        </>
      ) : null}
    </div>
  );
};
