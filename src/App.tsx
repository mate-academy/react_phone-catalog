import './App.scss';
import './reset.scss';
import { Header } from './modules/shared/components/Header';
import { Route, Routes } from 'react-router-dom';
import { HomePage } from './modules/HomePage';
import { Footer } from './modules/shared/components/Footer';
import { CatalogPage } from './modules/CatalogPage';
import { NotFoundPage } from './modules/NotFoundPage';
import { ProductPage } from './modules/ProductPage';
import { CartPage } from './modules/CartPage';
import { FavoritesPage } from './modules/FavoritesPage';
import { ScrollToTop } from './modules/shared/components/ScrollToTop';

export const App = () => (
  <div>
    <ScrollToTop />
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/phones"
        element={<CatalogPage category={'phones'} title={'Phones page'} />}
      />
      <Route
        path="/tablets"
        element={<CatalogPage category={'tablets'} title={'Tablets page'} />}
      />
      <Route
        path="/accessories"
        element={
          <CatalogPage category={'accessories'} title={'Accessories page'} />
        }
      />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <Footer />
  </div>
);
