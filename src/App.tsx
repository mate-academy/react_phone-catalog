import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { CartProvider } from './contexts/CartContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { HomePage } from './modules/HomePage';
import { NotFoundPage } from './modules/NotFoundPage';
import { PhonesPage } from './modules/PhonesPage';
import './App.scss';

const TabletsPage = lazy(() =>
  import('./modules/TabletsPage').then(m => ({ default: m.TabletsPage })),
);
const MacPage = lazy(() =>
  import('./modules/MacPage').then(m => ({ default: m.MacPage })),
);
const AccessoriesPage = lazy(() =>
  import('./modules/AccessoriesPage').then(m => ({
    default: m.AccessoriesPage,
  })),
);
const SearchPage = lazy(() =>
  import('./modules/CategoryPage').then(m => ({
    default: () => (
      <m.CategoryPage title="Search" subtitle="Find your next device." />
    ),
  })),
);
const ProductDetailsPage = lazy(() =>
  import('./modules/ProductDetailsPage').then(m => ({
    default: m.ProductDetailsPage,
  })),
);
const CartPage = lazy(() =>
  import('./modules/CartPage').then(m => ({ default: m.CartPage })),
);
const CheckoutPage = lazy(() =>
  import('./modules/CheckoutPage').then(m => ({ default: m.CheckoutPage })),
);
const FavoritesPage = lazy(() =>
  import('./modules/FavoritesPage').then(m => ({ default: m.FavoritesPage })),
);

const configuredBase = import.meta.env.BASE_URL.replace(/\/$/, '');
const routerBasename =
  configuredBase && window.location.pathname.startsWith(configuredBase)
    ? configuredBase
    : '/';

// Switching colour or capacity changes the product URL, but it is still the
// same page: no fade, no remount, no scroll jump.
const getRouteKey = (pathname: string) =>
  pathname.startsWith('/product/') ? '/product' : pathname;

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const routeKey = getRouteKey(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [routeKey]);

  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={getRouteKey(location.pathname)}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.28, 0.11, 0.32, 1] }}
      >
        <Suspense
          fallback={
            <div className="container page">
              <Loader count={4} />
            </div>
          }
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/phones" element={<PhonesPage />} />
            <Route path="/tablets" element={<TabletsPage />} />
            <Route path="/mac" element={<MacPage />} />
            <Route path="/accessories" element={<AccessoriesPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route
              path="/product/:productId"
              element={<ProductDetailsPage />}
            />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

export const App = () => (
  <MotionConfig reducedMotion="user">
    <CartProvider>
      <FavoritesProvider>
        <BrowserRouter basename={routerBasename}>
          <ScrollToTop />
          <div className="App">
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <Header />
            <main id="main" className="content" tabIndex={-1}>
              <AnimatedRoutes />
            </main>
            <Footer />
            <CartDrawer />
          </div>
        </BrowserRouter>
      </FavoritesProvider>
    </CartProvider>
  </MotionConfig>
);
