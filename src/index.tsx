import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { CartProvider } from './contexts/CartContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import './App.scss';

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <FavoritesProvider>
      <CartProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </CartProvider>
    </FavoritesProvider>
  </React.StrictMode>,
);
