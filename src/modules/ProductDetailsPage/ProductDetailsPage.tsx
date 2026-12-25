import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from './ProductDetailsPage.module.scss';
import { Breadcrumbs } from '@/modules/shared/components/Breadcrumbs';
import { Loader } from '@/modules/shared/components/Loader';
import { CATEGORY_LABELS } from '@/modules/shared/constants';
import chevronUpIcon from '@/icons/Arrow_Up.svg';
import {
  Category,
  getProductById,
  getProducts,
  getSuggestedProducts,
  ProductDetails,
} from '@/api/products';
import { Product } from '@/types/Product';
import { useStore } from '@/modules/shared/context/StoreContext';
import { ProductGallery } from './components/ProductGallery';
import { ProductActions } from './components/ProductActions';
import { ProductAbout } from './components/ProductAbout';
import { ProductSpecs } from './components/ProductSpecs';
import { ProductsSlider } from '../HomePage/components/ProductsSlider';

export const ProductDetailsPage = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const {
    products: catalogProducts,
    cartIds,
    favouriteIds,
    onAddToCart,
    onToggleFavourite,
  } = useStore();

  const detailsCacheRef = useRef(new Map<string, ProductDetails>());
  const suggestedCategoryRef = useRef<Category | null>(null);

  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [suggested, setSuggested] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId]);

  useEffect(() => {
    if (!productId) {
      setProduct(null);
      setSuggested([]);
      setHasError(true);
      setIsLoading(false);

      return;
    }

    let cancelled = false;
    const cached = detailsCacheRef.current.get(productId);

    if (cached) {
      setProduct(cached);
      setHasError(false);
      setIsLoading(false);
    } else {
      setHasError(false);
      setIsLoading(true);
    }

    const sourceProductsPromise =
      catalogProducts.length > 0
        ? Promise.resolve(catalogProducts)
        : getProducts();

    Promise.all([
      cached ? Promise.resolve(cached) : getProductById(productId),
      sourceProductsPromise,
    ])
      .then(async ([details, allProducts]) => {
        if (cancelled) {
          return;
        }

        detailsCacheRef.current.set(productId, details);
        detailsCacheRef.current.set(details.id, details);

        setProduct(details);
        setHasError(false);

        const nextCategory = details.category ?? 'phones';

        if (
          suggestedCategoryRef.current !== nextCategory ||
          suggested.length === 0
        ) {
          const suggestedProducts = await getSuggestedProducts(
            details,
            allProducts,
            12,
          );

          if (!cancelled) {
            suggestedCategoryRef.current = nextCategory;
            setSuggested(suggestedProducts);
          }
        }
      })
      .catch(() => {
        if (!cancelled && !cached) {
          setProduct(null);
          setSuggested([]);
          setHasError(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [productId, catalogProducts, suggested.length]);

  const cartIdsArray = useMemo(() => Array.from(cartIds), [cartIds]);
  const favouriteIdsArray = useMemo(
    () => Array.from(favouriteIds),
    [favouriteIds],
  );

  if (isLoading && !product) {
    return (
      <section
        className={`${styles.detailspage} ${styles['detailspage--loading']}`}
      >
        <Loader />
      </section>
    );
  }

  if (hasError || !product) {
    return (
      <section className={styles.detailspage}>
        <p className={styles.detailspage__error}>Product was not found</p>
      </section>
    );
  }

  const category: Category = product.category ?? 'phones';
  const rawId = String(product.id || productId || '');
  const shortId = rawId.slice(-6).toUpperCase();
  const isAdded =
    cartIds.has(String(product.id)) ||
    (productId ? cartIds.has(productId) : false);
  const isFavourite =
    favouriteIds.has(String(product.id)) ||
    (productId ? favouriteIds.has(productId) : false);

  return (
    <section className={styles.detailspage}>
      <Breadcrumbs
        items={[
          { label: CATEGORY_LABELS[category], to: `/${category}` },
          { label: product.name },
        ]}
      />

      <button
        type="button"
        className={styles['button--back']}
        onClick={() => navigate(-1)}
      >
        <img
          src={chevronUpIcon}
          alt=""
          aria-hidden="true"
          className={styles['button--back__icon']}
        />
        <span className={`text-small ${styles['button--back__text']}`}>
          Back
        </span>
      </button>

      <h2 className={styles.detailspage__title}>{product.name}</h2>

      <div className={styles.detailspage__gallery}>
        <ProductGallery images={product.images} productName={product.name} />
      </div>

      <div className={styles.detailspage__actions}>
        <ProductActions
          product={product}
          category={category}
          shortId={shortId}
          isAdded={isAdded}
          isFavourite={isFavourite}
          onAddToCart={onAddToCart}
          onToggleFavourite={onToggleFavourite}
        />
      </div>

      <ProductAbout description={product.description} />
      <ProductSpecs
        category={category}
        screen={product.screen}
        resolution={product.resolution}
        processor={product.processor}
        ram={product.ram}
        memory={product.capacity}
        camera={product.camera}
        zoom={product.zoom}
        cell={product.cell}
      />

      {suggested.length > 0 && (
        <section className={styles.detailspage__suggested}>
          <ProductsSlider
            title="You may also like"
            products={suggested}
            showFullPrice
            cartIds={cartIdsArray}
            favouriteIds={favouriteIdsArray}
            onAddToCart={onAddToCart}
            onToggleFavourite={onToggleFavourite}
          />
        </section>
      )}
    </section>
  );
};
