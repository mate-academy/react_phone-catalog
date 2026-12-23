import './App.scss';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';

type Category = 'phones' | 'tablets' | 'accessories';
const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const assetUrl = (path: string) => `${baseUrl}${path.replace(/^\/+/, '')}`;

type IconName =
  | 'heart'
  | 'bag'
  | 'search'
  | 'arrow-left'
  | 'arrow-right'
  | 'close'
  | 'home';
type CatalogProduct = {
  id: number;
  category: Category;
  itemId: string;
  name: string;
  fullPrice: number;
  price: number;
  screen: string;
  capacity: string;
  color: string;
  ram?: string;
  year: number;
  image: string;
};
type ProductDetails = {
  id: string;
  category: Category;
  name: string;
  capacityAvailable: string[];
  capacity: string;
  priceRegular: number;
  priceDiscount: number;
  colorsAvailable: string[];
  color: string;
  images: string[];
  description: { title: string; text: string[] }[];
  screen?: string;
  resolution?: string;
  processor?: string;
  ram?: string;
  camera?: string;
  zoom?: string;
  cell?: string[];
};
type CartItem = { product: CatalogProduct; quantity: number };
type Store = {
  cart: CartItem[];
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
  addToCart: (product: CatalogProduct) => void;
  changeQuantity: (id: string, change: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};

const StoreContext = createContext<Store | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);

    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch (error) {
    // Keep malformed persisted data visible while allowing the app to recover.
    // eslint-disable-next-line no-console
    console.error(`Could not read ${key} from localStorage.`, error);

    return fallback;
  }
}

function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>('phone-catalog-cart', []),
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStorage<string[]>('phone-catalog-favorites', []),
  );

  useEffect(() => {
    localStorage.setItem('phone-catalog-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(
      'phone-catalog-favorites',
      JSON.stringify(favoriteIds),
    );
  }, [favoriteIds]);

  const store = useMemo<Store>(
    () => ({
      cart,
      favoriteIds,
      toggleFavorite: id =>
        setFavoriteIds(current =>
          current.includes(id)
            ? current.filter(favoriteId => favoriteId !== id)
            : [...current, id],
        ),
      addToCart: product =>
        setCart(current =>
          current.some(item => item.product.itemId === product.itemId)
            ? current
            : [...current, { product, quantity: 1 }],
        ),
      changeQuantity: (id, change) =>
        setCart(current =>
          current.map(item =>
            item.product.itemId === id
              ? { ...item, quantity: Math.max(1, item.quantity + change) }
              : item,
          ),
        ),
      removeFromCart: id =>
        setCart(current => current.filter(item => item.product.itemId !== id)),
      clearCart: () => setCart([]),
    }),
    [cart, favoriteIds],
  );

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}

function useStore() {
  const store = useContext(StoreContext);

  if (!store) {
    throw new Error('useStore must be used within StoreProvider');
  }

  return store;
}

function useCatalogProducts() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(assetUrl('api/products.json'))
      .then(response => {
        if (!response.ok) {
          throw new Error(`Products request failed: ${response.status}`);
        }

        return response.json() as Promise<CatalogProduct[]>;
      })
      .then(data => {
        if (active) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return { products, loading, error };
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const heartPath = [
    'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1',
    'a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5',
    '1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z',
  ].join(' ');
  const paths: Record<IconName, ReactNode> = {
    heart: <path d={heartPath} />,
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    'arrow-left': <path d="m15 18-6-6 6-6" />,
    'arrow-right': <path d="m9 18 6-6-6-6" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Header() {
  const { cart, favoriteIds } = useStore();
  const cartQuantity = cart.reduce((total, item) => total + item.quantity, 0);
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const showSearch = ['/phones', '/tablets', '/accessories'].includes(
    location.pathname,
  );
  const [search, setSearch] = useState(searchParams.get('query') || '');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSearch(searchParams.get('query') || '');
  }, [location.pathname, searchParams]);

  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  const onSearchChange = (value: string) => {
    setSearch(value);
    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      const next = new URLSearchParams(searchParams);

      if (value) {
        next.set('query', value);
      } else {
        next.delete('query');
      }

      next.delete('page');
      setSearchParams(next);
    }, 300);
  };

  return (
    <header className="site-header">
      <div className="header-brand">
        <Link className="brand-mark" to="/" aria-label="Phone Catalog home">
          <span className="brand-symbol">◈</span>
          <span>Nice</span>
          <span className="brand-muted">Gadgets</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/phones">Phones</NavLink>
          <NavLink to="/tablets">Tablets</NavLink>
          <NavLink to="/accessories">Accessories</NavLink>
        </nav>
      </div>
      <div className="header-actions">
        {showSearch && (
          <div className="search-field">
            <Icon name="search" size={18} />
            <input
              id="catalog-search"
              type="search"
              aria-label="Search in catalog"
              placeholder="Search in catalog"
              value={search}
              onChange={event => onSearchChange(event.target.value)}
            />
          </div>
        )}
        <Link
          className={`header-icon ${
            location.pathname === '/favorites' ? 'is-active' : ''
          }`}
          to="/favorites"
          aria-label={`Favorites, ${favoriteIds.length} items`}
        >
          <Icon name="heart" />
          {favoriteIds.length > 0 && (
            <span className="icon-count">{favoriteIds.length}</span>
          )}
        </Link>
        <Link
          className={`header-icon ${location.pathname === '/cart' ? 'is-active' : ''}`}
          to="/cart"
          aria-label={`Shopping cart, ${cartQuantity} items`}
        >
          <Icon name="bag" />
          {cartQuantity > 0 && (
            <span className="icon-count">{cartQuantity}</span>
          )}
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="brand-mark" to="/">
          <span className="brand-symbol">◈</span>
          <span>Nice</span>
          <span className="brand-muted">Gadgets</span>
        </Link>
        <a
          href="https://github.com/Kaique-Diniz/react_phone-catalog"
          target="_blank"
          rel="noreferrer"
        >
          Github
        </a>
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}

function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-content">{children}</main>
      <Footer />
    </div>
  );
}

function ProductCard({ product }: { product: CatalogProduct }) {
  const { cart, favoriteIds, addToCart, toggleFavorite } = useStore();
  const isAdded = cart.some(item => item.product.itemId === product.itemId);
  const isFavorite = favoriteIds.includes(product.itemId);

  return (
    <article className="product-card">
      <Link
        className="product-image-link"
        to={`/product/${product.itemId}`}
        aria-label={`View ${product.name}`}
      >
        <img src={assetUrl(product.image)} alt={product.name} loading="lazy" />
      </Link>
      <Link className="product-name" to={`/product/${product.itemId}`}>
        {product.name}
      </Link>
      <div className="product-prices">
        <strong>${product.price}</strong>
        {product.price < product.fullPrice && <del>${product.fullPrice}</del>}
      </div>
      <div className="product-facts">
        <span>Screen</span>
        <b>{product.screen}</b>
        <span>Capacity</span>
        <b>{product.capacity}</b>
        <span>RAM</span>
        <b>{product.ram || '—'}</b>
      </div>
      <div className="product-actions">
        <button
          className={`button button-primary add-button ${isAdded ? 'is-added' : ''}`}
          onClick={() => addToCart(product)}
          disabled={isAdded}
        >
          {isAdded ? 'Added to cart' : 'Add to cart'}
        </button>
        <button
          className={`button favorite-button ${isFavorite ? 'is-favorite' : ''}`}
          onClick={() => toggleFavorite(product.itemId)}
          aria-label={
            isFavorite
              ? `Remove ${product.name} from favorites`
              : `Add ${product.name} to favorites`
          }
          aria-pressed={isFavorite}
        >
          <Icon name="heart" size={18} />
        </button>
      </div>
    </article>
  );
}

function ProductSlider({
  title,
  products,
}: {
  title: string;
  products: CatalogProduct[];
}) {
  const listRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    listRef.current?.scrollBy({
      left: direction * (listRef.current.clientWidth * 0.8),
      behavior: 'smooth',
    });
  };

  return (
    <section className="product-shelf">
      <div className="section-heading">
        <h2>{title}</h2>
        <div className="slider-controls">
          <button
            className="button arrow-button"
            onClick={() => scroll(-1)}
            aria-label={`Previous ${title} products`}
          >
            <Icon name="arrow-left" />
          </button>
          <button
            className="button arrow-button"
            onClick={() => scroll(1)}
            aria-label={`Next ${title} products`}
          >
            <Icon name="arrow-right" />
          </button>
        </div>
      </div>
      <div className="product-track" ref={listRef}>
        {products.map(product => (
          <ProductCard key={product.itemId} product={product} />
        ))}
      </div>
    </section>
  );
}

const banners = [
  { image: assetUrl('img/banner-phones.png'), title: 'Phones', to: '/phones' },
  {
    image: assetUrl('img/banner-tablets.png'),
    title: 'Tablets',
    to: '/tablets',
  },
  {
    image: assetUrl('img/banner-accessories.png'),
    title: 'Accessories',
    to: '/accessories',
  },
];

function CategorySection() {
  const categories: {
    title: string;
    count: string;
    image: string;
    to: string;
    tone: string;
  }[] = [
    {
      title: 'Mobile phones',
      count: '124 models',
      image: assetUrl('img/category-phones.webp'),
      to: '/phones',
      tone: 'category-lilac',
    },
    {
      title: 'Tablets',
      count: '36 models',
      image: assetUrl('img/category-tablets.webp'),
      to: '/tablets',
      tone: 'category-peach',
    },
    {
      title: 'Accessories',
      count: '34 models',
      image: assetUrl('img/category-accessories.webp'),
      to: '/accessories',
      tone: 'category-blue',
    },
  ];

  return (
    <section className="category-section">
      <div className="section-heading">
        <h2>Shop by category</h2>
      </div>
      <div className="category-grid">
        {categories.map(category => (
          <Link className="category-card" to={category.to} key={category.to}>
            <div className={`category-image ${category.tone}`}>
              <img src={category.image} alt="" loading="lazy" />
            </div>
            <h3>{category.title}</h3>
            <p>{category.count}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Loader() {
  return (
    <div className="loader" role="status">
      <span className="spinner" />
      <span>Loading...</span>
    </div>
  );
}

function ErrorMessage() {
  return (
    <div className="empty-state">
      <h2>Something went wrong</h2>
      <p>We couldn&apos;t load the catalog. Please try again.</p>
      <button
        className="button button-primary"
        onClick={() => window.location.reload()}
      >
        Reload
      </button>
    </div>
  );
}

function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/" aria-label="Home">
        <Icon name="home" size={16} />
      </Link>
      <span>/</span>
      <span>{current}</span>
    </nav>
  );
}

function HomePage() {
  const { products, loading, error } = useCatalogProducts();
  const [activeBanner, setActiveBanner] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveBanner(current => (current + 1) % banners.length),
      5000,
    );

    return () => clearInterval(interval);
  }, []);

  const hotPrices = [...products]
    .filter(product => product.fullPrice > product.price)
    .sort(
      (first, second) =>
        second.fullPrice - second.price - (first.fullPrice - first.price),
    )
    .slice(0, 12);
  const newest = [...products].sort((a, b) => b.year - a.year).slice(0, 12);

  return (
    <PageFrame>
      <h1 className="visually-hidden">Product Catalog</h1>
      <section className="hero-section" aria-label="Featured categories">
        <div className="hero-banner">
          <button
            className="button hero-arrow hero-prev"
            onClick={() =>
              setActiveBanner(
                (activeBanner - 1 + banners.length) % banners.length,
              )
            }
            aria-label="Previous banner"
          >
            <Icon name="arrow-left" />
          </button>
          <Link className="hero-image" to={banners[activeBanner].to}>
            <img
              src={banners[activeBanner].image}
              alt={`${banners[activeBanner].title} collection`}
            />
          </Link>
          <button
            className="button hero-arrow hero-next"
            onClick={() => setActiveBanner((activeBanner + 1) % banners.length)}
            aria-label="Next banner"
          >
            <Icon name="arrow-right" />
          </button>
        </div>
        <div className="hero-dots" aria-label="Choose a banner">
          {banners.map((banner, index) => (
            <button
              key={banner.title}
              className={`hero-dot ${index === activeBanner ? 'is-active' : ''}`}
              onClick={() => setActiveBanner(index)}
              aria-label={`Show ${banner.title} banner`}
              aria-current={index === activeBanner}
            />
          ))}
        </div>
      </section>
      {loading && <Loader />}
      {error && <ErrorMessage />}
      {!loading && !error && (
        <>
          <ProductSlider title="Brand new models" products={newest} />
          <CategorySection />
          <ProductSlider title="Hot prices" products={hotPrices} />
        </>
      )}
    </PageFrame>
  );
}

function NotFoundPage() {
  return (
    <PageFrame>
      <div className="empty-state not-found-state">
        <img src={assetUrl('img/page-not-found.png')} alt="" />
        <h1>Page not found</h1>
        <Link className="button button-primary" to="/">
          Go to home
        </Link>
      </div>
    </PageFrame>
  );
}

function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const { products, loading, error } = useCatalogProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const titleMap: Record<Category, string> = {
    phones: 'Mobile phones',
    tablets: 'Tablets',
    accessories: 'Accessories',
  };
  const isCategory = (category || '') in titleMap;
  const currentCategory = isCategory ? (category as Category) : 'phones';
  const title = titleMap[currentCategory];
  const requestedSort = searchParams.get('sort') || 'age';
  const sortBy = ['age', 'title', 'price'].includes(requestedSort)
    ? requestedSort
    : 'age';
  const requestedPerPage = searchParams.get('perPage') || 'all';
  const perPage = ['4', '8', '16', 'all'].includes(requestedPerPage)
    ? requestedPerPage
    : 'all';
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);
  const query = searchParams.get('query') || '';

  const filtered = products.filter(
    product =>
      product.category === currentCategory &&
      product.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const sorted = [...filtered].sort((first, second) => {
    if (sortBy === 'title') {
      return first.name.localeCompare(second.name);
    }

    if (sortBy === 'price') {
      return first.price - second.price;
    }

    return second.year - first.year;
  });
  const pageSize = perPage === 'all' ? sorted.length : Number(perPage);
  const pageCount = pageSize ? Math.ceil(sorted.length / pageSize) : 0;
  const visibleProducts =
    perPage === 'all'
      ? sorted
      : sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const updateQuery = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);

    if (value === 'all' || (key === 'page' && value === '1') || !value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setSearchParams(next);
  };

  if (!isCategory) {
    return <NotFoundPage />;
  }

  return (
    <PageFrame>
      <Breadcrumbs current={title} />
      <h1>{title}</h1>
      <p className="page-subtitle">{filtered.length} models</p>
      {loading && <Loader />}
      {error && <ErrorMessage />}
      {!loading && !error && (
        <>
          <div className="catalog-controls">
            <label>
              <span>Sort by</span>
              <select
                value={sortBy}
                onChange={event => updateQuery('sort', event.target.value)}
              >
                <option value="age">Newest</option>
                <option value="title">Alphabetically</option>
                <option value="price">Cheapest</option>
              </select>
            </label>
            <label>
              <span>Items on page</span>
              <select
                value={perPage}
                onChange={event => {
                  const next = new URLSearchParams(searchParams);
                  const value = event.target.value;

                  if (value === 'all') {
                    next.delete('perPage');
                  } else {
                    next.set('perPage', value);
                  }

                  next.delete('page');
                  setSearchParams(next);
                }}
              >
                <option value="4">4</option>
                <option value="8">8</option>
                <option value="16">16</option>
                <option value="all">All</option>
              </select>
            </label>
          </div>
          {visibleProducts.length > 0 ? (
            <>
              <div className="product-grid">
                {visibleProducts.map(product => (
                  <ProductCard key={product.itemId} product={product} />
                ))}
              </div>
              {pageCount > 1 && (
                <nav className="pagination" aria-label="Pagination">
                  <button
                    className="button arrow-button"
                    onClick={() =>
                      updateQuery('page', String(Math.max(1, currentPage - 1)))
                    }
                    disabled={currentPage <= 1}
                    aria-label="Previous page"
                  >
                    <Icon name="arrow-left" />
                  </button>
                  {Array.from(
                    { length: pageCount },
                    (_, index) => index + 1,
                  ).map(page => (
                    <button
                      key={page}
                      className={`button page-number ${page === currentPage ? 'is-active' : ''}`}
                      onClick={() => updateQuery('page', String(page))}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    className="button arrow-button"
                    onClick={() =>
                      updateQuery(
                        'page',
                        String(Math.min(pageCount, currentPage + 1)),
                      )
                    }
                    disabled={currentPage >= pageCount}
                    aria-label="Next page"
                  >
                    <Icon name="arrow-right" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="empty-state">
              <img src={assetUrl('img/product-not-found.png')} alt="" />
              <h2>
                {query
                  ? `There are no ${currentCategory} matching the query`
                  : `There are no ${currentCategory} yet`}
              </h2>
            </div>
          )}
        </>
      )}
    </PageFrame>
  );
}

function FavoritesPage() {
  const { favoriteIds } = useStore();
  const { products, loading, error } = useCatalogProducts();
  const favoriteProducts = products.filter(product =>
    favoriteIds.includes(product.itemId),
  );

  return (
    <PageFrame>
      <Breadcrumbs current="Favorites" />
      <h1>Favorites</h1>
      <p className="page-subtitle">{favoriteProducts.length} items</p>
      {loading && <Loader />}
      {error && <ErrorMessage />}
      {!loading &&
        !error &&
        (favoriteProducts.length ? (
          <div className="product-grid">
            {favoriteProducts.map(product => (
              <ProductCard key={product.itemId} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="heart" size={36} />
            <h2>Your favorites are empty</h2>
            <p>Save products you like and find them here.</p>
            <Link className="button button-primary" to="/phones">
              Browse phones
            </Link>
          </div>
        ))}
    </PageFrame>
  );
}

function CartPage() {
  const { cart, changeQuantity, removeFromCart, clearCart } = useStore();
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const checkout = () => {
    if (
      window.confirm(
        'Checkout is not implemented yet. Do you want to clear the Cart?',
      )
    ) {
      clearCart();
    }
  };

  return (
    <PageFrame>
      <Breadcrumbs current="Cart" />
      <button className="back-button" onClick={() => window.history.back()}>
        <Icon name="arrow-left" size={16} /> Back
      </button>
      <h1>Cart</h1>
      {cart.length === 0 ? (
        <div className="empty-state cart-empty">
          <img src={assetUrl('img/cart-is-empty.png')} alt="" />
          <h2>Your cart is empty</h2>
          <Link className="button button-primary" to="/phones">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(({ product, quantity }) => (
              <article className="cart-item" key={product.itemId}>
                <button
                  className="remove-item"
                  onClick={() => removeFromCart(product.itemId)}
                  aria-label={`Remove ${product.name} from cart`}
                >
                  <Icon name="close" size={18} />
                </button>
                <Link
                  to={`/product/${product.itemId}`}
                  className="cart-product-image"
                >
                  <img src={assetUrl(product.image)} alt={product.name} />
                </Link>
                <Link
                  className="cart-product-name"
                  to={`/product/${product.itemId}`}
                >
                  {product.name}
                </Link>
                <div className="quantity-control">
                  <button
                    className="button quantity-button"
                    onClick={() => changeQuantity(product.itemId, -1)}
                    aria-label={`Decrease ${product.name} quantity`}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    className="button quantity-button"
                    onClick={() => changeQuantity(product.itemId, 1)}
                    aria-label={`Increase ${product.name} quantity`}
                  >
                    +
                  </button>
                </div>
                <strong className="cart-item-price">
                  ${product.price * quantity}
                </strong>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <strong>${total}</strong>
            <p>Total for {totalQuantity} items</p>
            <button
              className="button button-primary checkout-button"
              onClick={checkout}
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </PageFrame>
  );
}

function ProductDetailsPage() {
  const { productId = '' } = useParams();
  const navigate = useNavigate();
  const {
    products,
    loading: catalogLoading,
    error: catalogError,
  } = useCatalogProducts();
  const [details, setDetails] = useState<ProductDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedCapacity, setSelectedCapacity] = useState('');
  const { favoriteIds, toggleFavorite, cart, addToCart } = useStore();

  const catalogProduct = products.find(product => product.itemId === productId);

  useEffect(() => {
    if (catalogLoading || catalogError) {
      return;
    }

    if (!catalogProduct) {
      setLoading(false);

      return;
    }

    let active = true;

    fetch(assetUrl(`api/${catalogProduct.category}.json`))
      .then(response => {
        if (!response.ok) {
          throw new Error(`Product details request failed: ${response.status}`);
        }

        return response.json() as Promise<ProductDetails[]>;
      })
      .then(items => {
        const found = items.find(item => item.id === productId);

        if (active) {
          setDetails(found || null);
          setSelectedColor(found?.color || '');
          setSelectedCapacity(found?.capacity || '');
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [catalogLoading, catalogError, catalogProduct, productId]);

  if (catalogError || error) {
    return (
      <PageFrame>
        <ErrorMessage />
      </PageFrame>
    );
  }

  if (catalogLoading || loading) {
    return (
      <PageFrame>
        <Loader />
      </PageFrame>
    );
  }

  if (!catalogProduct || !details) {
    return (
      <PageFrame>
        <div className="empty-state product-missing">
          <img src={assetUrl('img/product-not-found.png')} alt="" />
          <h1>Product was not found</h1>
          <Link className="button button-primary" to="/">
            Back to home
          </Link>
        </div>
      </PageFrame>
    );
  }

  const isFavorite = favoriteIds.includes(productId);
  const selectedCatalogProduct =
    products.find(
      product =>
        product.category === catalogProduct.category &&
        product.capacity === catalogProduct.capacity &&
        product.color === selectedColor,
    ) || {
      ...catalogProduct,
      color: selectedColor,
    };
  const isAdded = cart.some(
    item => item.product.itemId === selectedCatalogProduct.itemId,
  );
  const detailImage = (image: string) =>
    assetUrl(image.replace(`/${details.color}/`, `/${selectedColor}/`));
  const techSpecs = [
    ['Screen', details.screen],
    ['Resolution', details.resolution],
    ['Processor', details.processor],
    ['RAM', details.ram],
    ['Built in memory', details.capacity],
    ['Camera', details.camera],
    ['Zoom', details.zoom],
    ['Cell', details.cell?.join(', ')],
  ].filter(([, value]) => value);

  return (
    <PageFrame>
      <Breadcrumbs current={catalogProduct.category} />
      <button className="back-button" onClick={() => navigate(-1)}>
        <Icon name="arrow-left" size={16} /> Back
      </button>
      <h1>{details.name}</h1>
      <div className="details-layout">
        <div className="gallery">
          <div className="gallery-thumbnails">
            {details.images.map((image, index) => (
              <button
                className={`gallery-thumbnail ${index === selectedImage ? 'is-active' : ''}`}
                key={image}
                onClick={() => setSelectedImage(index)}
                aria-label={`Show product image ${index + 1}`}
              >
                <img src={detailImage(image)} alt="" />
              </button>
            ))}
          </div>
          <div className="gallery-main">
            <img
              src={detailImage(
                details.images[selectedImage] || details.images[0],
              )}
              alt={details.name}
            />
          </div>
        </div>
        <div className="details-purchase">
          <div className="variant-group">
            <div className="variant-label">
              <span>Available colors</span>
              <small>Product color: {selectedColor}</small>
            </div>
            <div className="color-options">
              {details.colorsAvailable.map(color => (
                <label
                  className="color-choice"
                  htmlFor={`color-${productId}-${color.replace(/\s+/g, '-')}`}
                  key={color}
                  title={color}
                >
                  <input
                    id={`color-${productId}-${color.replace(/\s+/g, '-')}`}
                    type="radio"
                    name="color"
                    value={color}
                    checked={selectedColor === color}
                    onChange={() => {
                      setSelectedColor(color);
                      setSelectedImage(0);
                    }}
                  />
                  <span className="visually-hidden">{color}</span>
                  <span
                    className={`color-swatch swatch-${color.replace(/\s+/g, '-')}`}
                  />
                </label>
              ))}
            </div>
          </div>
          {details.capacityAvailable.length > 0 && (
            <div className="variant-group">
              <div className="variant-label">Select capacity</div>
              <div className="capacity-options">
                {details.capacityAvailable.map(capacity => (
                  <label className="capacity-choice" key={capacity}>
                    <input
                      type="radio"
                      name="capacity"
                      value={capacity}
                      checked={selectedCapacity === capacity}
                      onChange={() => setSelectedCapacity(capacity)}
                    />
                    <span>{capacity}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          <div className="details-price">
            <strong>${details.priceDiscount}</strong>
            {details.priceDiscount < details.priceRegular && (
              <del>${details.priceRegular}</del>
            )}
          </div>
          <div className="details-actions">
            <button
              className={`button button-primary add-button ${isAdded ? 'is-added' : ''}`}
              disabled={isAdded}
              onClick={() => addToCart(selectedCatalogProduct)}
            >
              {isAdded ? 'Added to cart' : 'Add to cart'}
            </button>
            <button
              className={`button favorite-button ${isFavorite ? 'is-favorite' : ''}`}
              onClick={() => toggleFavorite(productId)}
              aria-label={
                isFavorite ? 'Remove from favorites' : 'Add to favorites'
              }
              aria-pressed={isFavorite}
            >
              <Icon name="heart" />
            </button>
          </div>
          <div className="details-facts">
            <span>Screen</span>
            <b>{details.screen || '—'}</b>
            <span>Resolution</span>
            <b>{details.resolution || '—'}</b>
            <span>Processor</span>
            <b>{details.processor || '—'}</b>
            <span>RAM</span>
            <b>{details.ram || '—'}</b>
          </div>
        </div>
      </div>
      <div className="product-information">
        <section>
          <h2>About</h2>
          {details.description.map(section => (
            <div className="description-section" key={section.title}>
              <h3>{section.title}</h3>
              {section.text.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        </section>
        <section>
          <h2>Tech specs</h2>
          <dl className="spec-list">
            {techSpecs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <ProductSlider
        title="You may also like"
        products={products
          .filter(
            product =>
              product.category === details.category &&
              product.itemId !== productId,
          )
          .slice(0, 8)}
      />
    </PageFrame>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:productId" element={<ProductDetailsPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/:category" element={<CategoryPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export const App = () => (
  <BrowserRouter basename={baseUrl}>
    <StoreProvider>
      <AppRoutes />
    </StoreProvider>
  </BrowserRouter>
);
