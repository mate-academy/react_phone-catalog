import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { App } from './App';
import { CartProvider } from './modules/shared/context/CartContext';
import { FavoritesProvider } from './modules/shared/context/FavoritesContext';
import { ThemeProvider } from './modules/shared/context/ThemeContext';
import { HomePage } from './modules/HomePage';
import { CatalogPage } from './modules/CatalogPage';
import { ProductDetailsPage } from './modules/ProductDetailsPage';
import { CartPage } from './modules/CartPage';
import { FavoritesPage } from './modules/FavoritesPage';
import { NotFoundPage } from './modules/NotFoundPage';

export const Root = () => (
  <ThemeProvider>
    <FavoritesProvider>
      <CartProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<HomePage />} />
              <Route path="home" element={<Navigate to="/" replace />} />
              <Route
                path="phones"
                element={<CatalogPage key="phones" category="phones" />}
              />
              <Route
                path="tablets"
                element={<CatalogPage key="tablets" category="tablets" />}
              />
              <Route
                path="accessories"
                element={
                  <CatalogPage key="accessories" category="accessories" />
                }
              />
              <Route
                path="product/:productId"
                element={<ProductDetailsPage />}
              />
              <Route path="cart" element={<CartPage />} />
              <Route path="favorites" element={<FavoritesPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </HashRouter>
      </CartProvider>
    </FavoritesProvider>
  </ThemeProvider>
);
