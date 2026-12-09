import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Product, ProductDetails } from '../shared/types';
import {
  getCategoryDetails,
  getProductDetails,
  getProducts,
  getSuggestedProducts,
} from '../shared/api/products';
import { CATEGORY_NAMES } from '../shared/utils/categories';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { BackButton } from '../shared/components/BackButton';
import { Loader } from '../shared/components/Loader';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import { Message } from '../shared/components/Message';
import { ProductsSlider } from '../shared/components/ProductsSlider';
import { ImageGallery } from './components/ImageGallery';
import { ProductOptions } from './components/ProductOptions';
import { AboutSection } from './components/AboutSection';
import { TechSpecs } from './components/TechSpecs';
import styles from './ProductDetailsPage.module.scss';

export const ProductDetailsPage: React.FC = () => {
  const { productId = '' } = useParams();
  const navigate = useNavigate();

  const [details, setDetails] = useState<ProductDetails | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [suggested, setSuggested] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => setReloadKey(key => key + 1), []);

  useEffect(() => {
    let isActual = true;

    setIsLoading(true);
    setHasError(false);

    Promise.all([getProductDetails(productId), getProducts()])
      .then(([loadedDetails, products]) => {
        if (!isActual) {
          return;
        }

        setDetails(loadedDetails);
        setProduct(products.find(item => item.itemId === productId) || null);
      })
      .catch(() => isActual && setHasError(true))
      .finally(() => isActual && setIsLoading(false));

    getSuggestedProducts(productId)
      .then(products => isActual && setSuggested(products))
      .catch(() => isActual && setSuggested([]));

    return () => {
      isActual = false;
    };
  }, [productId, reloadKey]);

  const goToVariant = async (color: string, capacity: string) => {
    if (!details) {
      return;
    }

    const variants = await getCategoryDetails(details.category);
    const sameModel = variants.filter(
      item => item.namespaceId === details.namespaceId,
    );
    const variant =
      sameModel.find(
        item => item.color === color && item.capacity === capacity,
      ) ||
      sameModel.find(item => item.color === color) ||
      sameModel.find(item => item.capacity === capacity);

    if (variant && variant.id !== details.id) {
      navigate(`/product/${variant.id}`, { replace: true });
    }
  };

  const isShowingOtherModel = details?.id !== productId;

  if ((isLoading && (!details || isShowingOtherModel)) || !productId) {
    return (
      <div className={styles.page}>
        <Loader />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className={styles.page}>
        <ErrorMessage onReload={reload} />
      </div>
    );
  }

  if (!details) {
    return (
      <div className={styles.page}>
        <BackButton />
        <Message
          text="Product was not found"
          image="img/product-not-found.png"
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.navigation}>
        <Breadcrumbs
          items={[
            {
              label: CATEGORY_NAMES[details.category],
              to: `/${details.category}`,
            },
            { label: details.name },
          ]}
        />
        <BackButton />
      </div>

      <h1 className={styles.title}>{details.name}</h1>

      <div className={styles.top}>
        <ImageGallery
          key={details.id}
          images={details.images}
          name={details.name}
        />

        <ProductOptions
          details={details}
          product={product}
          productNumber={product?.id}
          onColorChange={color => goToVariant(color, details.capacity)}
          onCapacityChange={capacity => goToVariant(details.color, capacity)}
        />
      </div>

      <div className={styles.info}>
        <AboutSection description={details.description} />
        <TechSpecs details={details} />
      </div>

      {suggested.length > 0 && (
        <ProductsSlider title="You may also like" products={suggested} />
      )}
    </div>
  );
};
