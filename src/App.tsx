import './App.scss';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { ShopProvider } from './context/ShopContext';

import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';

import { Home } from './pages/Home/Home';
import { Catalog } from './pages/Catalog/Catalog';
import { Favorites } from './pages/Favorites/Favorites';
import { Cart } from './pages/Cart/Cart';
import { Details } from './pages/Details/Details';
import { NotFound } from './pages/NotFound/NotFound';

export const App = () => (
  <BrowserRouter>
    <ShopProvider>
      <div id="top">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/phones" element={<Catalog type="phones" />} />
          <Route path="/tablets" element={<Catalog type="tablets" />} />
          <Route path="/accessories" element={<Catalog type="accessories" />} />
          <Route path="/product/:productId" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </ShopProvider>
  </BrowserRouter>
);
