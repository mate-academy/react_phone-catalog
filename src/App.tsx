import './App.scss';

import { useEffect, useMemo, useRef, useState } from 'react';

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';

import { ShopProvider, useShop, Product } from './context/ShopContext';

import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { ProductsList } from './components/ProductsList/ProductsList';

import { HomeIcon, HeartIcon } from './components/Header/Header';

type BreadcrumbItem = {
  label: string;
  to?: string;
};

function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="app-breadcrumb" aria-label="Breadcrumb">
      <Link to="/" aria-label="Home" className="app-breadcrumb__home">
        <HomeIcon />
      </Link>

      {items.map((item, index) => (
        <div className="app-breadcrumb__item" key={`${item.label}-${index}`}>
          <svg
            className="app-breadcrumb__chevron"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 3L11 8L6 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}

const banners = [
  '/img/banner-phones.png',
  '/img/banner-tablets.png',
  '/img/banner-accessories.png',
];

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

type ProductDescription = {
  title: string;
  text?: string[];
};

type ProductDetails = {
  id: string;
  namespaceId?: string;
  name: string;
  category?: string;
  images?: string[];
  colorsAvailable?: string[];
  color?: string;
  capacityAvailable?: string[];
  capacity?: string;
  priceDiscount?: number;
  priceRegular?: number;
  screen?: string;
  resolution?: string;
  processor?: string;
  ram?: string;
  camera?: string;
  zoom?: string;
  description?: ProductDescription[];
  year?: number;
  itemId?: string;
};

type RawProduct = {
  id: string | number;
  itemId?: string;
  name: string;
  category: string;
  price?: number;
  fullPrice?: number;
  priceRegular?: number;
  priceDiscount?: number;
  image?: string;
  images?: string[];
  year?: number;
  screen?: string;
  capacity?: string;
  ram?: string;
  color?: string;
};

const load = async <T,>(path: string): Promise<T> => {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json() as Promise<T>;
};

const normalizeProduct = (product: RawProduct): Product => ({
  ...product,
  price: product.priceDiscount ?? product.price ?? product.priceRegular ?? 0,
  fullPrice: product.priceRegular ?? product.fullPrice,
  image: product.images?.[0] ?? product.image,
});

function HomeProductsCarousel({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const updateScrollButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;

      setCanScrollLeft(track.scrollLeft > 1);
      setCanScrollRight(track.scrollLeft < maxScroll - 1);
    };

    updateScrollButtons();

    track.addEventListener('scroll', updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      track.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [products.length]);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>('.product-card');

    if (!track || !card) {
      return;
    }

    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 16),
      behavior: 'smooth',
    });
  };

  return (
    <section className="home-products-section">
      <div className="home-products-heading">
        <h2>{title}</h2>

        <div className="home-products-controls">
          <button
            type="button"
            aria-label={`Previous ${title}`}
            disabled={!canScrollLeft}
            onClick={() => scroll(-1)}
          >
            ‹
          </button>

          <button
            type="button"
            aria-label={`Next ${title}`}
            disabled={!canScrollRight}
            onClick={() => scroll(1)}
          >
            ›
          </button>
        </div>
      </div>

      <div className="home-products-track" ref={trackRef}>
        <ProductsList products={products} />
      </div>
    </section>
  );
}

// HOME

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    load<RawProduct[]>('/api/products.json')
      .then(data => setProducts(data.map(normalizeProduct)))
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide(current => (current + 1) % banners.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [banners.length]);

  const newest = useMemo(
    () =>
      [...products]
        .sort((a, b) => (b.year || 0) - (a.year || 0))
        .slice(0, 8),
    [products],
  );

  const hot = useMemo(
    () =>
      [...products]
        .sort((a, b) => {
          const discountA = (a.fullPrice ?? a.price) - a.price;
          const discountB = (b.fullPrice ?? b.price) - b.price;

          return discountB - discountA;
        })
        .slice(0, 8),
    [products],
  );

  return (
    <main className="container home">
      <h1 className="home-welcome">Welcome to Nice Gadgets store!</h1>

      <section className="hero">
        <button
          type="button"
          className="hero-prev"
          aria-label="Previous banner"
          onClick={() => setSlide(current => (current + 2) % banners.length)}
        >
          ‹
        </button>

        <img src={banners[slide]} alt="Featured collection" />

        <button
          type="button"
          className="hero-next"
          aria-label="Next banner"
          onClick={() => setSlide(current => (current + 1) % banners.length)}
        >
          ›
        </button>
      </section>

      <div className="dots">
        {banners.map((_, index) => (
          <button
            type="button"
            key={index}
            className={slide === index ? 'active' : ''}
            aria-label={`Show banner ${index + 1}`}
            aria-pressed={slide === index}
            onClick={() => setSlide(index)}
          />
        ))}
      </div>

      <HomeProductsCarousel title="Brand new models" products={newest} />

      <section className="categories">
        <h2>Shop by category</h2>

        <div>
          {[
            ['Phones', 'phones', 'MobilePhone.png'],
            ['Tablets', 'tablets', 'category-tablets.png'],
            ['Accessories', 'accessories', 'category-accessories.png'],
          ].map(([label, url, img]) => (
            <Link
              to={`/${url}`}
              key={url}
              className={`category-card category-card--${url}`}
            >
              <div className="category-card__image">
                <img src={`/img/${img}`} alt={label} />
              </div>

              <h3>{label}</h3>

              <span>
                {products.filter(product => product.category === url).length}
                {' models'}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <HomeProductsCarousel title="Hot prices" products={hot} />
    </main>
  );
}

// CATALOG

function Catalog({ type }: { type: 'phones' | 'tablets' | 'accessories' }) {
  const [params, setParams] = useSearchParams();

  const [all, setAll] = useState<Product[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(false);

    load<RawProduct[]>(`/api/${type}.json`)
      .then(data => setAll(data.map(normalizeProduct)))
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
}

// FAVORITES

function Favorites() {
  const { favorites } = useShop();

  return (
    <main className="container page favorites-page">
      <Breadcrumb items={[{ label: 'Favorites' }]} />

      <h1>Favorites</h1>

      <p className="muted">{favorites.length} items</p>

      {favorites.length ? (
        <ProductsList products={favorites} />
      ) : (
        <p>No favorite products yet</p>
      )}
    </main>
  );
}

// CART

function Cart() {
  const { cart, removeCart, changeQty, clearCart } = useShop();

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const qty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [confirm, setConfirm] = useState(false);

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: 'Cart' }]} />

      <h1>Cart</h1>

      {!cart.length ? (
        <div className="empty">
          <img src="/img/cart-is-empty.png" alt="Empty cart" />

          <h2>Your cart is empty</h2>
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            {cart.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <button
                  className="remove"
                  onClick={() => removeCart(product.id)}
                >
                  ×
                </button>

                <img src={`/${product.image}`} alt={product.name} />

                <b>{product.name}</b>

                <div className="quantity">
                  <button onClick={() => changeQty(product.id, quantity - 1)}>
                    −
                  </button>

                  {quantity}

                  <button onClick={() => changeQty(product.id, quantity + 1)}>
                    +
                  </button>
                </div>

                <strong>${product.price * quantity}</strong>
              </article>
            ))}
          </div>

          <aside>
            <h2>${total}</h2>

            <p>{`Total for ${qty} items`}</p>

            <button className="checkout" onClick={() => setConfirm(true)}>
              Checkout
            </button>
          </aside>
        </div>
      )}

      {confirm && (
        <div className="overlay">
          <div className="dialog">
            <p>
              Checkout is not implemented yet. Do you want to clear the Cart?
            </p>

            <button
              onClick={() => {
                clearCart();
                setConfirm(false);
              }}
            >
              Confirm
            </button>

            <button onClick={() => setConfirm(false)}>Cancel</button>
          </div>
        </div>
      )}
    </main>
  );
}

// PRODUCT DETAILS

function Details() {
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
  }, [products.length, productId, loading]);

  useEffect(() => {
    setLoading(true);
    setPic(0);

    Promise.all([
      load<RawProduct[]>('/api/products.json'),
      load<ProductDetails[]>('/api/phones.json'),
      load<ProductDetails[]>('/api/tablets.json'),
      load<ProductDetails[]>('/api/accessories.json'),
    ])
      .then(([allProducts, ...categories]) => {
        const all = categories.flat();

        setProducts(allProducts.map(normalizeProduct));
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

  const isAdded = product
    ? cart.some(item => item.product.id === product.id)
    : false;

  const isFavorite = product
    ? favorites.some(item => item.id === product.id)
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
          <img
            className="main-photo"
            src={`/${images[pic]}`}
            alt={productName}
          />

          <div className="gallery-thumbnails">
            {images.map((image: string, index: number) => (
              <button
                key={image}
                className={pic === index ? 'active' : ''}
                onClick={() => setPic(index)}
                aria-label={`Show product image ${index + 1}`}
              >
                <img
                  src={`/${image}`}
                  alt={`${productName} view ${index + 1}`}
                />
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
          <ProductsList
            products={products
              .filter(item => item.id !== product?.id)
              .slice(0, 20)}
          />
        </div>
      </section>
    </main>
  );
}

// NOT FOUND

function NotFound() {
  return (
    <main className="container page not-found">
      <img src="/img/page-not-found.png" alt="Page not found" />

      <h1>Page not found</h1>

      <Link to="/">Go home</Link>
    </main>
  );
}

// APP

export const App = () => (
  <BrowserRouter>
    <ShopProvider>
      <div id="top">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/phones" element={<Catalog type="phones" />} />
          <Route path="/tablets" element={<Catalog type="tablets" />} />
          <Route path="/accessories" element={<Catalog type="accessories" />} />
          <Route path="/product/:productId" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </ShopProvider>
  </BrowserRouter>
);
