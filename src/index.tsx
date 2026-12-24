import { createRoot } from 'react-dom/client';
import { HashRouter as Router } from 'react-router-dom';
import { CartProvider } from './modules/shared/context/CartContext';
import { FavoritesProvider } from './modules/shared/context/FavoritesContext';
import { App } from './App';
import './fonts.scss';

createRoot(document.getElementById('root') as HTMLElement).render(
  <Router>
    <CartProvider>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </CartProvider>
  </Router>,
);
