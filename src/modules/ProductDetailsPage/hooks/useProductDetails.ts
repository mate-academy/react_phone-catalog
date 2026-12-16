import { skipToken } from '@reduxjs/toolkit/query';
import { isValidCategory } from '@shared/constants/categories';
import { useBackNavigation } from '@shared/hooks';
import {
  useGetProductDetailsQuery,
  useGetProductsQuery,
} from '@store/api/catalogApi';
import { useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { getSuggestedProducts } from '../utils/getSuggestedProducts';

export const useProductDetails = () => {
  const { productId } = useParams();
  const { pathname, state } = useLocation();
  const navigate = useNavigate();

  const category = pathname.split('/')[1];

  const {
    currentData: categoryProducts,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProductDetailsQuery(
    isValidCategory(category) && productId ? category : skipToken,
  );

  const {
    data: products,
    isLoading: isCatalogLoading,
    isFetching: isCatalogFetching,
    isError: isCatalogError,
    refetch: refetchCatalog,
  } = useGetProductsQuery();

  const catalogProduct = products?.find(
    item => item.itemId === productId && item.category === category,
  );

  const product = categoryProducts?.find(item => item.id === productId);

  const variants = product
    ? categoryProducts?.filter(item => item.namespaceId === product.namespaceId)
    : [];

  const suggestedProducts = useMemo(
    () =>
      products && productId && isValidCategory(category)
        ? getSuggestedProducts(products, productId, category)
        : [],
    [products, productId, category],
  );

  const handleBack = useBackNavigation(
    isValidCategory(category) ? `/${category}` : '/',
  );

  const handleReload = () => {
    if (isError) {
      void refetch();
    }

    if (isCatalogError) {
      void refetchCatalog();
    }
  };

  const handleVariantChange = (color: string, capacity: string) => {
    if (!product) {
      return;
    }

    const nextProduct = variants?.find(
      item => item.color === color && item.capacity === capacity,
    );

    if (!nextProduct || nextProduct.id === product.id) {
      return;
    }

    navigate(`/${category}/${nextProduct.id}`, {
      replace: true,
      state,
    });
  };

  return {
    category,
    product,
    catalogProduct,
    suggestedProducts,
    isLoading:
      isLoading ||
      (isFetching && !categoryProducts) ||
      isCatalogLoading ||
      (isCatalogFetching && !products),
    isError: isError || isCatalogError,
    refetch: handleReload,
    handleBack,
    handleVariantChange,
  };
};
