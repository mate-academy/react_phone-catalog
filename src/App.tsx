import { Outlet } from 'react-router-dom';
import './App.scss';
import { Header } from './modules/shared/components/Header';
import { Footer } from './modules/shared/components/Footer';
import { CartProvider } from './contexts/CartContext';
import { FavoritesProvider } from './contexts/FavoritesContext';

export const App = () => (
  <div className="app">
    <CartProvider>
      <FavoritesProvider>
        <Header />

        <main className="app_container">
          <Outlet />
        </main>

        <Footer />
      </FavoritesProvider>
    </CartProvider>
  </div>
);
