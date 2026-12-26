import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { HomePage } from './modules/HomePage';
import { CartPage } from './modules/CartPage/components/CartPage';
import { PageNotFound } from './modules/shared/components/PageNotFound';
import { Favorites } from './modules/Favorites/components/Favorites';
import { ProductsPage } from './modules/ProductsPage/components';
import { FavoritesProvider } from './modules/shared/context/FavoritesProvider';
import { CartProvider } from './modules/shared/context/CartProvider';
// eslint-disable-next-line max-len
import { ProductDetailsPage } from './modules/ProductDetailsPage/components/ProductDetailsPage';

const ProductDetailsRoute = () => {
  const { productId } = useParams();

  return <ProductDetailsPage productId={productId || ''} />;
};

createRoot(document.getElementById('root') as HTMLElement).render(
  <HashRouter>
    <FavoritesProvider>
      <CartProvider>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<HomePage />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route
              path="phones"
              element={<ProductsPage category={'phones'} />}
            />
            <Route
              path="tablets"
              element={<ProductsPage category={'tablets'} />}
            />
            <Route
              path="accessories"
              element={<ProductsPage category={'accessories'} />}
            />
            <Route path="favorites" element={<Favorites />} />
            <Route path="cart" element={<CartPage />} />
            <Route
              path="product/:productId"
              element={<ProductDetailsRoute />}
            />

            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </CartProvider>
    </FavoritesProvider>
  </HashRouter>,
);
