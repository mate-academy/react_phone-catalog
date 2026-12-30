import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { getProducts, getCategoryDetails } from '../../api/products';
import { ProductDetails } from '../../types/ProductDetails';
import { Loader } from '../Loader';
import { Breadcrumbs } from '../Breadcrumbs';
import { Product } from '../../types/Product';
import { getSuggestedProducts } from '../../utils/getSuggestedProducts';
import { ProductCard } from '../ProductCard';
import styles from './ProductDetailsPage.module.scss';
import { productColors } from '../../utils/productColors';
import type { TouchEvent } from 'react';
import { useFavorites } from '../../hooks/useFavourites';
import { useCart } from '../../hooks/useCart';
import { NotFoundPage } from '../NotFoundPage';

export const ProductDetailsPage = () => {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const navigate = useNavigate();
  const [variants, setVariants] = useState<ProductDetails[]>([]);
  const [reloadCount, setReloadCount] = useState(0);
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [catalogId, setCatalogId] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const { favorites, toggleFavorite } = useFavorites();
  const [catalogProduct, setCatalogProduct] = useState<Product | null>(null);
  const { cart, dispatch } = useCart();

  useEffect(() => {
    let isActive = true;

    setCatalogId(null);
    setCatalogProduct(null);

    setIsLoading(true);
    setHasError(false);
    setProduct(null);
    setSelectedImageIndex(0);

    getProducts()
      .then(async products => {
        const selectedProduct = products.find(
          item => item.itemId === productId,
        );

        if (!isActive || !selectedProduct) {
          return;
        }

        setCatalogId(selectedProduct.id);
        setCatalogProduct(selectedProduct);

        setSuggestedProducts(
          getSuggestedProducts(products, selectedProduct.itemId),
        );

        const categoryDetails = await getCategoryDetails(
          selectedProduct.category,
        );

        if (isActive) {
          setVariants(categoryDetails);
          const details = categoryDetails.find(item => item.id === productId);

          setProduct(details || null);
        }
      })
      .catch(() => {
        if (isActive) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [productId, reloadCount]);

  useEffect(() => {
    const track = suggestionsRef.current;

    if (isLoading || !product || !track) {
      return;
    }

    const updateScrollButtons = () => {
      setCanScrollLeft(track.scrollLeft > 1);

      setCanScrollRight(
        track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      );
    };

    updateScrollButtons();

    track.addEventListener('scroll', updateScrollButtons);

    const observer = new ResizeObserver(updateScrollButtons);

    observer.observe(track);

    return () => {
      track.removeEventListener('scroll', updateScrollButtons);
      observer.disconnect();
    };
  }, [product, isLoading]);

  if (isLoading) {
    return <Loader label="Loading product..." />;
  }

  if (hasError) {
    return (
      <div>
        <p>Something went wrong</p>

        <button
          type="button"
          onClick={() => setReloadCount(count => count + 1)}
        >
          Reload
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <NotFoundPage
        title="Product was not found"
        image="product-not-found.png"
      />
    );
  }

  const categoryTitles = {
    phones: 'Phones',
    tablets: 'Tablets',
    accessories: 'Accessories',
  };

  const handleCapacityChange = (capacity: string) => {
    const variant = variants.find(
      item =>
        item.namespaceId === product.namespaceId &&
        item.color === product.color &&
        item.capacity === capacity,
    );

    if (variant) {
      navigate(`/product/${variant.id}`);
    }
  };

  const handleColorChange = (color: string) => {
    const variant = variants.find(
      item =>
        item.namespaceId === product.namespaceId &&
        item.capacity === product.capacity &&
        item.color === color,
    );

    if (variant) {
      navigate(`/product/${variant.id}`);
    }
  };

  const techSpecs = [
    ['Screen', product.screen],
    ['Resolution', product.resolution],
    ['Processor', product.processor],
    ['RAM', product.ram],
    ['Capacity', product.capacity],
    ['Camera', product.camera],
    ['Zoom', product.zoom],
    ['Cell', product.cell.join(', ')],
  ];

  const scrollSuggestions = (direction: number) => {
    const track = suggestionsRef.current;
    const card = track?.firstElementChild;

    if (!track || !card) {
      return;
    }

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    track.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: 'smooth',
    });
  };

  const handleTouchStart = (event: TouchEvent<HTMLImageElement>) => {
    const touch = event.touches[0];

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchCancel = () => {
    touchStart.current = null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLImageElement>) => {
    const start = touchStart.current;

    touchStart.current = null;

    if (!start) {
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    const isHorizontal = Math.abs(deltaX) > Math.abs(deltaY);

    if (Math.abs(deltaX) < 50 || !isHorizontal) {
      return;
    }

    const direction = deltaX < 0 ? 1 : -1;
    const lastIndex = product.images.length - 1;

    setSelectedImageIndex(index =>
      Math.max(0, Math.min(index + direction, lastIndex)),
    );
  };

  const isFavorite = favorites.some(item => item.itemId === product.id);

  const handleFavoriteClick = () => {
    if (catalogProduct) {
      toggleFavorite(catalogProduct);
    }
  };

  const isInCart = cart.some(item => item.product.itemId === product.id);

  const handleAddToCart = () => {
    if (catalogProduct) {
      dispatch({ type: 'add', product: catalogProduct });
    }
  };

  return (
    <div className={styles.page}>
      <Breadcrumbs
        title={product.name}
        parent={{
          title: categoryTitles[product.category],
          to: `/${product.category}`,
        }}
      />
      <button
        type="button"
        className={styles.back}
        onClick={() => navigate(-1)}
      >
        <img
          src={`${import.meta.env.BASE_URL}img/icons/chevron-left.svg`}
          alt=""
          width={16}
          height={16}
        />
        Back
      </button>
      <h1 className={styles.title}>{product.name}</h1>
      <div className={styles.overview}>
        <div className={styles.gallery}>
          <div className={styles.thumbnails}>
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                className={styles.thumbnail}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === selectedImageIndex}
                onClick={() => setSelectedImageIndex(index)}
              >
                <img src={`${import.meta.env.BASE_URL}${image}`} alt="" />
              </button>
            ))}
          </div>

          <img
            className={styles.mainImage}
            src={`${import.meta.env.BASE_URL}${product.images[selectedImageIndex]}`}
            alt={product.name}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
          />
        </div>

        <div className={styles.purchase}>
          {catalogId !== null && (
            <p className={styles.productId}>ID: {catalogId}</p>
          )}
          <fieldset className={styles.colors}>
            <legend>Available colors</legend>
            <div className={styles.colorOptions}>
              {product.colorsAvailable.map(color => (
                <label key={color}>
                  <input
                    aria-label={color}
                    type="radio"
                    name="color"
                    value={color}
                    checked={color === product.color}
                    onChange={() => handleColorChange(color)}
                  />
                  <span
                    className={styles.colorSwatch}
                    style={{
                      backgroundColor:
                        productColors[
                          color.toLowerCase().replace(/\s+/g, '')
                        ] || color,
                    }}
                    aria-hidden="true"
                  />
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className={styles.capacity}>
            <legend>Select capacity</legend>
            <div className={styles.capacityOptions}>
              {product.capacityAvailable.map(capacity => (
                <label key={capacity}>
                  <input
                    type="radio"
                    name="capacity"
                    value={capacity}
                    checked={capacity === product.capacity}
                    onChange={() => handleCapacityChange(capacity)}
                  />
                  <span>{capacity}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className={styles.prices}>
            <span className={styles.price}>${product.priceDiscount}</span>
            <del className={styles.fullPrice}>${product.priceRegular}</del>
          </div>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.addToCart}
              onClick={handleAddToCart}
              disabled={isInCart || !catalogProduct}
            >
              {isInCart ? 'Added to cart' : 'Add to cart'}
            </button>

            <button
              type="button"
              className={styles.favorite}
              onClick={handleFavoriteClick}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite
                  ? `Remove ${product.name} from favorites`
                  : `Add ${product.name} to favorites`
              }
            >
              <img
                src={`${import.meta.env.BASE_URL}img/icons/${
                  isFavorite ? 'favorites-filled.svg' : 'favorites.svg'
                }`}
                alt=""
                width={16}
                height={16}
              />
            </button>
          </div>
          <dl className={styles.summarySpecs}>
            <div>
              <dt>Screen</dt>
              <dd>{product.screen}</dd>
            </div>

            <div>
              <dt>Resolution</dt>
              <dd>{product.resolution}</dd>
            </div>

            <div>
              <dt>Processor</dt>
              <dd>{product.processor}</dd>
            </div>

            <div>
              <dt>RAM</dt>
              <dd>{product.ram}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className={styles.information}>
        <section className={styles.about}>
          <h2>About</h2>

          {product.description.map(description => (
            <div key={description.title}>
              <h3>{description.title}</h3>

              {description.text.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        </section>

        <section className={styles.techSpecs}>
          <h2>Tech specs</h2>

          <dl>
            {techSpecs
              .filter(([, value]) => Boolean(value))
              .map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </section>
      </div>
      <section className={styles.suggestions}>
        <div className={styles.suggestionsHeader}>
          <h2>You may also like</h2>
          <div className={styles.sliderControls}>
            <button
              type="button"
              aria-label="Previous suggestions"
              onClick={() => scrollSuggestions(-1)}
              disabled={!canScrollLeft}
            >
              <img
                className={styles.previousArrow}
                src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
                alt=""
                width={16}
                height={16}
              />
            </button>

            <button
              type="button"
              aria-label="Next suggestions"
              onClick={() => scrollSuggestions(1)}
              disabled={!canScrollRight}
            >
              <img
                src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
                alt=""
                width={16}
                height={16}
              />
            </button>
          </div>
        </div>

        <div className={styles.suggestionsTrack} ref={suggestionsRef}>
          {suggestedProducts.map(suggestedProduct => (
            <ProductCard key={suggestedProduct.id} product={suggestedProduct} />
          ))}
        </div>
      </section>
    </div>
  );
};
