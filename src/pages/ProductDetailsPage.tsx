import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProducts, getSuggestedProducts } from '../api/products';
import { getCategoryProductDetails } from '../api/productDetails';
import { ErrorState } from '../components/ErrorState';
import { Loader } from '../components/Loader';
import { PageTitle } from '../components/PageTitle';
import { ProductsList } from '../components/ProductsList';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import type { Product } from '../types/Product';
import type { ProductDetails } from '../types/ProductDetails';
import { publicAsset } from '../publicAsset';
import styles from './ProductDetailsPage.module.scss';

const COLOR_SWATCH_MAP: Record<string, string> = {
  spaceblack: '#4a4a4a',
  deeppurple: '#5f4b8b',
  'space gray': '#636366',
  spacegray: '#636366',
  midnight: '#1f2430',
  starlight: '#f5e6c8',
  red: '#c1121f',
  gold: '#d4af37',
  silver: '#d9d9d9',
};

const formatCapacityLabel = (value: string) => {
  return value.replace(/(\d+)([A-Za-z]+)/, '$1 $2');
};

export const ProductDetailsPage: React.FC = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [products, setProducts] = useState<Product[]>([]);
  const [details, setDetails] = useState<ProductDetails | null>(null);
  const [variants, setVariants] = useState<ProductDetails[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  const [suggestedStartIndex, setSuggestedStartIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!productId) {
      setDetails(null);
      setVariants([]);
      setIsLoading(false);

      return;
    }

    let isMounted = true;

    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(async allProducts => {
        if (!isMounted) {
          return;
        }

        setProducts(allProducts);

        const cardProduct = allProducts.find(
          product => product.itemId === productId,
        );

        if (!cardProduct) {
          setDetails(null);
          setVariants([]);

          return;
        }

        const categoryDetails = await getCategoryProductDetails(
          cardProduct.category,
        );

        if (!isMounted) {
          return;
        }

        const currentDetails =
          categoryDetails.find(product => product.id === productId) || null;

        if (!currentDetails) {
          setDetails(null);
          setVariants([]);

          return;
        }

        setDetails(currentDetails);
        setVariants(
          categoryDetails.filter(
            product => product.namespaceId === currentDetails.namespaceId,
          ),
        );
        setSelectedImage(currentDetails.images[0] || '');

        const suggestions = await getSuggestedProducts(productId, 8);

        if (!isMounted) {
          return;
        }

        setSuggestedProducts(suggestions);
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
  }, [productId, reloadKey]);

  useEffect(() => {
    if (details?.images[0]) {
      setSelectedImage(details.images[0]);
    }
  }, [details?.id, details?.images]);

  const productCardData = useMemo(
    () => products.find(product => product.itemId === productId) || null,
    [products, productId],
  );

  const selectedVariantId = useMemo(() => {
    if (!details) {
      return null;
    }

    return (color: string, capacity: string) =>
      variants.find(
        variant => variant.color === color && variant.capacity === capacity,
      )?.id || null;
  }, [details, variants]);

  const inCart = productId ? isInCart(productId) : false;
  const favorite = productId ? isFavorite(productId) : false;
  const getSwatchColor = (color: string) =>
    COLOR_SWATCH_MAP[color.toLowerCase()] || color;
  const techSpecs = [
    ['Screen', details?.screen || ''],
    ['Resolution', details?.resolution || ''],
    ['Processor', details?.processor || ''],
    ['RAM', details?.ram || ''],
    ['Built in memory', details?.capacity || ''],
    ['Camera', details?.camera || ''],
    ['Zoom', details?.zoom || ''],
    ['Cell', details?.cell.join(', ') || ''],
  ].filter(([, value]) => Boolean(value));

  if (isLoading) {
    return (
      <div className="container">
        <Loader label="Loading product details..." />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="container">
        <ErrorState
          message="Something went wrong. Please reload the page."
          onAction={() => setReloadKey(key => key + 1)}
        />
      </div>
    );
  }

  if (!productId || !details || !productCardData) {
    return (
      <div className="container">
        <button
          className={styles.back}
          type="button"
          onClick={() => navigate(-1)}
        >
          Back
        </button>
        <PageTitle>Product was not found</PageTitle>
      </div>
    );
  }

  const categoryPath = `/${details.category}`;
  const categoryTitle =
    details.category[0].toUpperCase() + details.category.slice(1);
  const displayProductCode =
    details.productCode || String(productCardData.id).padStart(6, '0');
  const displayedImage = selectedImage || details.images[0];
  const maxSuggestedIndex = Math.max(0, suggestedProducts.length - 4);
  const visibleSuggestedProducts = suggestedProducts.slice(
    suggestedStartIndex,
    suggestedStartIndex + 4,
  );

  return (
    <div className={`container ${styles.root}`}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumbs">
        <Link className={styles.breadcrumbsHome} to="/">
          <img
            className={styles.breadcrumbsHomeIcon}
            src={publicAsset('img/home.png')}
            alt=""
            aria-hidden="true"
          />
          <span className="visuallyHidden">Home</span>
        </Link>
        <span className={styles.breadcrumbsSep}>›</span>
        <Link className={styles.breadcrumbsLink} to={categoryPath}>
          {categoryTitle}
        </Link>
        <span className={styles.breadcrumbsSep}>›</span>
        <span className={styles.breadcrumbsCurrent}>{details.name}</span>
      </nav>

      <button
        className={styles.back}
        type="button"
        onClick={() => navigate(-1)}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M9.5 4.5L6 8L9.5 11.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Back</span>
      </button>

      <h1 className={styles.title}>{details.name}</h1>

      <section className={styles.top}>
        <div className={styles.gallery}>
          <div className={styles.thumbs} role="list">
            {details.images.map((image, index) => (
              <button
                key={image}
                className={
                  image === selectedImage
                    ? `${styles.thumbBtn} ${styles.thumbBtnActive}`
                    : styles.thumbBtn
                }
                type="button"
                aria-label={`Show product photo ${index + 1}`}
                aria-pressed={image === displayedImage}
                onClick={() => setSelectedImage(image)}
              >
                <img src={publicAsset(image)} alt="" />
              </button>
            ))}
          </div>

          <div className={styles.imageWrap}>
            <img
              className={styles.image}
              src={displayedImage ? publicAsset(displayedImage) : undefined}
              alt={details.name}
            />
          </div>
        </div>

        <div className={styles.panel}>
          <div className={`${styles.section} ${styles.colorsSection}`}>
            <div className={styles.sectionTop}>
              <div className={styles.sectionLabel}>Available colors</div>
              <div className={styles.productCode}>ID: {displayProductCode}</div>
            </div>
            <div className={styles.chips}>
              {details.colorsAvailable.map(color => {
                const variantId = selectedVariantId?.(color, details.capacity);
                const isActive = details.color === color;
                const isDisabled = !variantId;

                return (
                  <button
                    key={color}
                    className={`${styles.color} ${isActive ? styles.colorActive : ''} ${isDisabled ? styles.optionDisabled : ''}`.trim()}
                    type="button"
                    title={color}
                    disabled={isDisabled}
                    onClick={() => {
                      if (variantId && variantId !== details.id) {
                        navigate(`/product/${variantId}`);
                      }
                    }}
                  >
                    <input
                      className={styles.optionInput}
                      type="radio"
                      name="product-color"
                      checked={isActive}
                      readOnly
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                    <span
                      className={styles.colorSwatch}
                      style={{ backgroundColor: getSwatchColor(color) }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`${styles.section} ${styles.capacitySection}`}>
            <div className={styles.sectionLabel}>Select capacity</div>
            <div className={styles.chips}>
              {details.capacityAvailable.map(capacity => {
                const variantId = selectedVariantId?.(details.color, capacity);
                const isActive = details.capacity === capacity;
                const isDisabled = !variantId;

                return (
                  <button
                    key={capacity}
                    className={`${styles.capacity} ${isActive ? styles.capacityActive : ''} ${isDisabled ? styles.optionDisabled : ''}`.trim()}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      if (variantId && variantId !== details.id) {
                        navigate(`/product/${variantId}`);
                      }
                    }}
                  >
                    <input
                      className={styles.optionInput}
                      type="radio"
                      name="product-capacity"
                      checked={isActive}
                      readOnly
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                    {formatCapacityLabel(capacity)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.prices}>
            <span className={styles.price}>${details.priceDiscount}</span>
            {details.priceRegular > details.priceDiscount && (
              <span className={styles.fullPrice}>${details.priceRegular}</span>
            )}
          </div>

          <div className={styles.ctaRow}>
            <button
              className={
                inCart
                  ? `${styles.addBtn} ${styles.addBtnActive}`
                  : styles.addBtn
              }
              type="button"
              disabled={inCart}
              onClick={() => addToCart(details.id)}
            >
              {inCart ? 'Added to cart' : 'Add to cart'}
            </button>

            <button
              className={
                favorite
                  ? `${styles.favBtn} ${styles.favBtnActive}`
                  : styles.favBtn
              }
              type="button"
              aria-label={
                favorite ? 'Remove from favourites' : 'Add to favourites'
              }
              onClick={() => toggleFavorite(details.id)}
            >
              <svg
                className={styles.favBtnIcon}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d={[
                    'M8 13.2L7.3 12.57C3.4 9.05 1 6.87 1 4.2',
                    'C1 2.02 2.72 1 4.25 1C5.48 1 6.55 1.64 7.13 2.64',
                    'H8.87C9.45 1.64 10.52 1 11.75 1C13.28 1 15 2.02 15 4.2',
                    'C15 6.87 12.6 9.05 8.7 12.57L8 13.2Z',
                  ].join('')}
                  stroke="currentColor"
                  fill={favorite ? 'currentColor' : 'none'}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <dl className={styles.specs}>
            <div>
              <dt>Screen</dt>
              <dd>{details.screen}</dd>
            </div>
            <div>
              <dt>Resolution</dt>
              <dd>{details.resolution}</dd>
            </div>
            <div>
              <dt>Processor</dt>
              <dd>{details.processor}</dd>
            </div>
            <div>
              <dt>RAM</dt>
              <dd>{details.ram}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.about}>
          <h2>About</h2>
          <div className={styles.aboutContent}>
            {details.description.map(block => (
              <div key={block.title} className={styles.aboutBlock}>
                <h3>{block.title}</h3>
                {block.text.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.tech}>
          <h2>Tech specs</h2>
          <dl>
            {techSpecs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.suggested}>
        <div className={styles.suggestedTop}>
          <h2 className={styles.suggestedTitle}>You may also like</h2>
          <div className={styles.suggestedActions}>
            <button
              className={`${styles.suggestedBtn} ${styles.suggestedBtnPrev}`}
              type="button"
              aria-label="Previous suggested products"
              onClick={() =>
                setSuggestedStartIndex(current => Math.max(0, current - 1))
              }
              disabled={suggestedStartIndex === 0}
            />
            <button
              className={styles.suggestedBtn}
              type="button"
              aria-label="Next suggested products"
              onClick={() =>
                setSuggestedStartIndex(current =>
                  Math.min(maxSuggestedIndex, current + 1),
                )
              }
              disabled={suggestedStartIndex >= maxSuggestedIndex}
            />
          </div>
        </div>

        <ProductsList products={visibleSuggestedProducts} />
      </section>
    </div>
  );
};
