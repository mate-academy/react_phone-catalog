import { Route, Routes, Navigate } from 'react-router-dom';
import { App } from './App';
import { HomePage } from './modules/HomePage';
import { NotFoundPage } from './modules/NotFoundPage';
import { ProductsPage } from './modules/ProductsPage';
import { ProductDetailsPage } from './modules/ProductDetailsPage';
import { FavouritesPage } from './modules/FavouritesPage';
import { CartPage } from './modules/CartPage';
import { ContactsPage } from './modules/ContactsPage';
import { RightsPage } from './modules/RightsPage';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<HomePage />} />
        <Route path="home" element={<Navigate to="/" replace />} />

        <Route
          path="phones"
          element={
            <ProductsPage
              category="phones"
              pageTitle="Mobile phones"
              emptyMessage="There are no phones yet"
            />
          }
        />
        <Route
          path="tablets"
          element={
            <ProductsPage
              category="tablets"
              pageTitle="Tablets"
              emptyMessage="There are no tablets yet"
            />
          }
        />
        <Route
          path="accessories"
          element={
            <ProductsPage
              category="accessories"
              pageTitle="Accessories"
              emptyMessage="There are no accessories yet"
            />
          }
        />

        <Route path=":category/:productId" element={<ProductDetailsPage />} />

        <Route path="favourites" element={<FavouritesPage />} />
        <Route path="cart" element={<CartPage />} />

        <Route path="contacts" element={<ContactsPage />} />
        <Route path="rights" element={<RightsPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};
