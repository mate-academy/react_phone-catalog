import { Route, Routes } from 'react-router-dom';

import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { HomePage } from './modules/HomePage';
import { CategoryPage } from './modules/Shared/components/CategoryPage';
import { ProductDetailsPage } from './modules/ProductDetailsPage';
import { FavoritesPage } from './modules/FavoritesPage';
import { CartPage } from './modules/CartPage';
import { NotFoundPage } from './modules/NotFoundPage';

export const App = () => (
  <div className="app">
    <Header />

    <main className="main">
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/phones" element={<CategoryPage category="phones" />} />

        <Route path="/tablets" element={<CategoryPage category="tablets" />} />

        <Route
          path="/accessories"
          element={<CategoryPage category="accessories" />}
        />

        <Route path="/product/:productId" element={<ProductDetailsPage />} />

        <Route path="/favorites" element={<FavoritesPage />} />

        <Route path="/cart" element={<CartPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>

    <Footer />
  </div>
);
