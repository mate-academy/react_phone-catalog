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

// HOME

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [slide, setSlide] = useState(0);

  const banners = [
    '/img/banner-phones.png',
    '/img/banner-tablets.png',
    '/img/banner-accessories.png',
  ];

  useEffect(() => {
    load<RawProduct[]>('/api/products.json')
      .then(data => setProducts(data.map(normalizeProduct)))
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide(current => (current + 1) % 3);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const newest = [...products]
    .sort((a, b) => (b.year || 0) - (a.year || 0))
    .slice(0, 8);

  const hot = [...products]
    .sort((a, b) => {
      const discountA = (a.fullPrice ?? a.price) - a.price;
      const discountB = (b.fullPrice ?? b.price) - b.price;

      return discountB - discountA;
    })
    .slice(0, 8);

  return (
    <main className="container home">
      <h1 className="visually-hidden">Product Catalog</h1>

      <section className="hero">
        <button onClick={() => setSlide((slide + 2) % 3)}>‹</button>

        <img src={banners[slide]} alt="Featured collection" />

        <button onClick={() => setSlide((slide + 1) % 3)}>›</button>
      </section>

      <div className="dots">
        {banners.map((_, index) => (
          <button
            key={index}
            className={slide === index ? 'active' : ''}
            onClick={() => setSlide(index)}
          />
        ))}
      </div>

      <section>
        <h2>Brand new models</h2>

        <ProductsList products={newest} />
      </section>

      <section className="categories">
        <h2>Shop by category</h2>

        <div>
          {[
            ['Phones', 'phones', 'category-phones.webp'],
            ['Tablets', 'tablets', 'category-tablets.webp'],
            ['Accessories', 'accessories', 'category-accessories.webp'],
          ].map(([label, url, img]) => (
            <Link to={`/${url}`} key={url}>
              <img src={`/img/${img}`} alt={label} />

              <h3>{label}</h3>

              <span>
                {products.filter(product => product.category === url).length}
                {' models'}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Hot prices</h2>

        <ProductsList products={hot} />
      </section>
    </main>
  );
}

// CATALOG

function Catalog() {
  const { type = 'phones' } = useParams();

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
      <div className="crumb">
        <Link to="/" aria-label="Home" className="home-breadcrumb">
          <HomeIcon />
        </Link>

        <span className="breadcrumb-chevron" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M6 3L11 8L6 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <span>{label}</span>
      </div>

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
          <div className="filters">
            <label htmlFor="sort-select">Sort by</label>

            <select
              id="sort-select"
              value={sort}
              onChange={event => update('sort', event.target.value)}
            >
              <option value="age">Newest</option>
              <option value="title">Alphabetically</option>
              <option value="price">Cheapest</option>
            </select>

            <label htmlFor="per-page-select">Items on page</label>

            <select
              id="per-page-select"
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

          <ProductsList products={shown} />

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
      <div className="crumb favorites-breadcrumb">
        <Link to="/" aria-label="Home" className="home-breadcrumb">
          <HomeIcon />
        </Link>

        <span className="breadcrumb-chevron" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M6 3L11 8L6 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <span>Favorites</span>
      </div>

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
      <div className="crumb">
        <Link to="/">Home</Link> / Cart
      </div>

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

  const { cart, favorites, addCart, toggleFavorite } = useShop();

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

  const scrollSuggested = (direction: number) => {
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
      <div className="crumb details-breadcrumbs">
        <Link to="/" aria-label="Home" className="home-breadcrumb">
          <HomeIcon />
        </Link>

        <span>/</span>

        <Link to={`/${category}`}>{category}</Link>

        <span>/</span>

        <span className="current-crumb">{productName}</span>
      </div>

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
              onClick={() => scrollSuggested(-1)}
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Next products"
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
          <Route path="/phones" element={<Catalog />} />
          <Route path="/tablets" element={<Catalog />} />
          <Route path="/accessories" element={<Catalog />} />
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
