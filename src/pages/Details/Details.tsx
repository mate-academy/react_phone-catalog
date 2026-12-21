import { useEffect, useRef, useState } from 'react';

import { Link, useNavigate, useParams } from 'react-router-dom';

import { useShop } from '../../context/ShopContext';

import { HeartIcon } from '../../components/Header/Header';
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';
import { ProductsList } from '../../components/ProductsList/ProductsList';

import type { Product, ProductDetails, RawProduct } from '../../types/product';

import { load, normalizeProduct } from '../../utils/products';

const colorValues: Record<string, string> = {
  black: '#1f2024',
  blue: '#215e9e',
  coral: '#f08075',
  gold: '#d5b78b',
  graphite: '#55565b',
  green: '#7b9b80',
  midnight: '#242a38',
  midnightgreen: '#405b53',
  pink: '#e8b8c5',
  purple: '#8b79a8',
  red: '#c83d42',
  'rose gold': '#d9a18b',
  rosegold: '#d9a18b',
  sierrablue: '#9bbbd5',
  silver: '#c7c9cc',
  'sky-blue': '#8bb9df',
  'space gray': '#77787c',
  'space-gray': '#77787c',
  spaceblack: '#343438',
  spacegray: '#77787c',
  starlight: '#e8dfca',
  white: '#f4f4f2',
  yellow: '#f1d45b',
};

const getSuggestedProducts = (
  products: Product[],
  currentProductId: string,
): Product[] => {
  const available = products.filter(
    item =>
      String(item.id) !== currentProductId &&
      String(item.itemId ?? '') !== currentProductId,
  );

  const shuffled = [...available];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, 12);
};



export const Details = () => {
  const { productId = '' } = useParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [allDetails, setAllDetails] = useState<ProductDetails[]>([]);
  const [details, setDetails] = useState<ProductDetails | null>(null);
  const [pic, setPic] = useState(0);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const suggestedRef = useRef<HTMLDivElement>(null);

  const [canScrollSuggestedLeft, setCanScrollSuggestedLeft] = useState(false);

  const [canScrollSuggestedRight, setCanScrollSuggestedRight] = useState(false);

  const { cart, favorites, addCart, toggleFavorite } = useShop();

  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const track = suggestedRef.current;

    if (!track) {
      return;
    }

    const updateScrollButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;

      setCanScrollSuggestedLeft(track.scrollLeft > 1);
      setCanScrollSuggestedRight(track.scrollLeft < maxScroll - 1);
    };

    updateScrollButtons();

    track.addEventListener('scroll', updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      track.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [suggestedProducts.length, productId, loading]);

  useEffect(() => {
    setLoading(true);
    setPic(0);

    Promise.all([
      load<RawProduct[]>('api/products.json'),
      load<ProductDetails[]>('api/phones.json'),
      load<ProductDetails[]>('api/tablets.json'),
      load<ProductDetails[]>('api/accessories.json'),
    ])
      .then(([allProducts, ...categories]) => {
        const all = categories.flat();

        const normalizedProducts = allProducts.map(normalizeProduct);

        setProducts(normalizedProducts);
        setSuggestedProducts(
          getSuggestedProducts(normalizedProducts, productId),
        );
        setAllDetails(all);

        const found = all.find(item => item.id === productId);

        setDetails(found || null);
      })
      .catch(() => {
        setDetails(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [productId]);

  const product = products.find(
    item => String(item.itemId || item.id) === productId,
  );

  const productKey = product
    ? String(product.itemId ?? product.id)
    : '';

  const isAdded = product
    ? cart.some(
        item => String(item.product.itemId ?? item.product.id) === productKey,
      )
    : false;

  const isFavorite = product
    ? favorites.some(
        item => String(item.itemId ?? item.id) === productKey,
      )
    : false;

  const selectVariant = (color: string, capacity: string) => {
    if (!details) {
      return;
    }

    const variants = allDetails.filter(
      item =>
        item.namespaceId === details.namespaceId &&
        item.category === details.category,
    );

    const target =
      variants.find(
        item => item.color === color && item.capacity === capacity,
      ) ||
      variants.find(
        item => item.color === color && item.capacity === details.capacity,
      ) ||
      variants.find(
        item => item.capacity === capacity && item.color === details.color,
      );

    if (target) {
      navigate(`/product/${target.id}`);
    }
  };

  const scrollSuggested = (direction: -1 | 1) => {
    suggestedRef.current?.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    });
  };

  if (loading) {
    return <main className="container page">Loading...</main>;
  }

  if (!product && !details) {
    return (
      <main className="container page">
        <h1>Product was not found</h1>

        <Link to="/">Home</Link>
      </main>
    );
  }

  const images = details?.images || [
    product?.image || 'img/product-not-found.png',
  ];

  const category = product?.category || details?.category;
  const productName = product?.name || details?.name;

  return (
    <main className="container page details-page">
      <Breadcrumb
        items={[
          { label: category || '', to: `/${category}` },
          { label: productName || '' },
        ]}
      />

      <button className="back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h1>{productName}</h1>

      <div className="details">
        <div className="gallery">
          <img className="main-photo" src={images[pic]} alt={productName} />

          <div className="gallery-thumbnails">
            {images.map((image: string, index: number) => (
              <button
                key={image}
                className={pic === index ? 'active' : ''}
                onClick={() => setPic(index)}
                aria-label={`Show product image ${index + 1}`}
              >
                <img src={image} alt={`${productName} view ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="product-purchase">
          <div className="details-option-heading">
            <h3>Available colors</h3>

            <span className="product-id">ID: {details?.id || productId}</span>
          </div>

          <div className="color-options">
            {(details?.colorsAvailable || []).map((color: string) => (
              <button
                type="button"
                className={`choice color-choice ${
                  color === details?.color ? 'selected' : ''
                }`}
                key={color}
                title={color}
                aria-label={`Choose ${color}`}
                aria-pressed={color === details?.color}
                onClick={() => selectVariant(color, details?.capacity || '')}
              >
                <span
                  className="color-swatch"
                  style={{
                    backgroundColor: colorValues[color.toLowerCase()] || color,
                  }}
                />
              </button>
            ))}
          </div>

          <h3>Select capacity</h3>

          <div className="capacity-options">
            {(details?.capacityAvailable || []).map((capacity: string) => (
              <button
                type="button"
                className={`capacity-button ${
                  capacity === details?.capacity ? 'selected' : ''
                }`}
                key={capacity}
                aria-pressed={capacity === details?.capacity}
                onClick={() => selectVariant(details?.color || '', capacity)}
              >
                {capacity}
              </button>
            ))}
          </div>

          <div className="details-price">
            <strong>${details?.priceDiscount ?? product?.price ?? 0}</strong>

            {details?.priceRegular != null && (
              <del>${details.priceRegular}</del>
            )}
          </div>

          <div className="details-actions">
            <button
              className={isAdded ? 'added' : ''}
              disabled={!product || isAdded}
              onClick={() => product && addCart(product)}
            >
              {isAdded ? 'Added to cart' : 'Add to cart'}
            </button>

            <button
              className={`details-heart ${isFavorite ? 'selected' : ''}`}
              disabled={!product}
              onClick={() => product && toggleFavorite(product)}
              aria-label="Toggle favorite"
              aria-pressed={isFavorite}
            >
              <HeartIcon filled={isFavorite} />
            </button>
          </div>

          <div className="details-short-specs">
            <div>
              <span>Screen</span>
              <b>{details?.screen || '—'}</b>
            </div>

            <div>
              <span>Resolution</span>
              <b>{details?.resolution || '—'}</b>
            </div>

            <div>
              <span>Processor</span>
              <b>{details?.processor || '—'}</b>
            </div>

            <div>
              <span>RAM</span>
              <b>{details?.ram || '—'}</b>
            </div>

            <div>
              <span>Built in memory</span>
              <b>{details?.capacity || '—'}</b>
            </div>
          </div>
        </div>
      </div>

      <section className="details-section">
        <h2>About</h2>

        {(details?.description || []).map(description => (
          <div key={description.title}>
            <h3>{description.title}</h3>

            {description.text?.map((text: string) => <p key={text}>{text}</p>)}
          </div>
        ))}
      </section>

      <section className="details-section tech-specs">
        <h2>Tech specs</h2>

        <div className="tech-spec-row">
          <span>Screen</span>
          <b>{details?.screen || product?.screen || '—'}</b>
        </div>

        <div className="tech-spec-row">
          <span>Resolution</span>
          <b>{details?.resolution || '—'}</b>
        </div>

        <div className="tech-spec-row">
          <span>Processor</span>
          <b>{details?.processor || '—'}</b>
        </div>

        <div className="tech-spec-row">
          <span>RAM</span>
          <b>{details?.ram || product?.ram || '—'}</b>
        </div>

        <div className="tech-spec-row">
          <span>Capacity</span>
          <b>{details?.capacity || product?.capacity || '—'}</b>
        </div>

        <div className="tech-spec-row">
          <span>Camera</span>
          <b>{details?.camera || '—'}</b>
        </div>

        <div className="tech-spec-row">
          <span>Zoom</span>
          <b>{details?.zoom || '—'}</b>
        </div>
      </section>

      <section className="suggested-products">
        <div className="suggested-heading">
          <h2>You may also like</h2>

          <div className="suggested-controls">
            <button
              type="button"
              aria-label="Previous products"
              disabled={!canScrollSuggestedLeft}
              onClick={() => scrollSuggested(-1)}
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Next products"
              disabled={!canScrollSuggestedRight}
              onClick={() => scrollSuggested(1)}
            >
              →
            </button>
          </div>
        </div>

        <div className="suggested-products-track" ref={suggestedRef}>
          <ProductsList products={suggestedProducts} />
        </div>
      </section>
    </main>
  );
};
