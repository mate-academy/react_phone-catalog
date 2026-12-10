import './App.scss';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CategoryPage } from './components/CategoryPage';
import { HomePage } from './components/HomePage';
import { FavoritesPage } from './components/FavoritesPage';
import { getProducts } from './services/products';
import { useEffect, useState } from 'react';
import { Product } from './types/Product';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';
import { ProductPage } from './components/ProductPage/ProductPage';

export const App = () => {
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadProducts = () => {
    setIsLoading(true);
    setHasError(false);

    getProducts()
      .then(setProductsList)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="App">
      <Header />
      <main className="section">
        <div className="container">
          {isLoading && <Loader />}
          {hasError && <ErrorMessage onReload={loadProducts} />}
          {!isLoading && !hasError && (
            <Routes>
              <Route path="/" element={<HomePage products={productsList} />} />

              <Route
                path=":category"
                element={<CategoryPage products={productsList} />}
              />
              <Route
                path="/:category/:productId"
                element={<ProductPage products={productsList} />}
              />

              <Route
                path="favorites"
                element={<FavoritesPage products={productsList} />}
              />
              <Route path="cart" element={<h1>Cart</h1>} />

              <Route path="*" element={<h1>Page not found</h1>} />
            </Routes>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};
