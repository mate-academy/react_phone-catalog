import { Route, Routes } from 'react-router-dom';

import { Header } from './components/Header/Header';
import { HomePage } from './pages/HomePage/HomePage';
import { CartPage } from './pages/CartPage/CartPage';
import { Footer } from './components/Footer/Footer';

import { ProductDetailsPage } from './pages/ProductDetailsPage/ProductDetailsPage';

import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { FavouritesPage } from './pages/FavouritesPage/FavouritesPage';

import { FavouritesProvider } from './context/FavouritesContext';
import { CartProvider, useCart } from './context/CartContext';

import { ProductsProvider } from './context/ProductsContext';

import './App.scss';

const AppContent = () => {
  const { products, cartCount, changeQuantity, removeProduct, clearCart } =
    useCart();

  return (
    <div className="app">
      <Header cartCount={cartCount} />

      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/phones"
            element={
              <CatalogPage
                key="phones"
                title="Mobile phones"
                category="phones"
              />
            }
          />

          <Route
            path="/tablets"
            element={
              <CatalogPage key="tablets" title="Tablets" category="tablets" />
            }
          />

          <Route
            path="/accessories"
            element={
              <CatalogPage
                key="accessories"
                title="Accessories"
                category="accessories"
              />
            }
          />

          <Route
            path="/:category/:productId"
            element={<ProductDetailsPage />}
          />

          <Route path="/favourites" element={<FavouritesPage />} />

          <Route
            path="/cart"
            element={
              <CartPage
                products={products}
                onChangeQuantity={changeQuantity}
                onRemoveProduct={removeProduct}
                onCheckout={clearCart}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export const App = () => (
  <ProductsProvider>
    <CartProvider>
      <FavouritesProvider>
        <AppContent />
      </FavouritesProvider>
    </CartProvider>
  </ProductsProvider>
);
