import './App.scss';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CategoryPage } from './components/CategoryPage';
import { HomePage } from './components/HomePage';

export const App = () => {
  return (
    <div className="App">
      <Header />
      <main className="section">
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path=":category" element={<CategoryPage />} />
            <Route path="/:category/:productId" element={<h1>Element </h1>} />

            <Route path="favorites" element={<h1>Favorites</h1>} />
            <Route path="cart" element={<h1>Cart</h1>} />

            <Route path="*" element={<h1>Page not found</h1>} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
};
