import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import { Header } from './components/Header/Header';
import { HomePage } from './pages/HomePage/HomePage';
import { CartPage } from './pages/CartPage/CartPage';

import type { CartProduct } from './types/CartProduct';

import './App.scss';

const initialProducts: CartProduct[] = [
  {
    id: 1,
    name: 'Apple iPhone 14 Pro 128GB Space Black',
    price: 999,
    quantity: 1,
    image: '/img/phones/apple-iphone-14-pro/spaceblack/00.webp',
  },
  {
    id: 2,
    name: 'Apple iPhone 14 128GB Purple',
    price: 859,
    quantity: 1,
    image: '/img/phones/apple-iphone-14/purple/00.webp',
  },
  {
    id: 3,
    name: 'Apple iPhone 11 Pro Max 64GB Gold',
    price: 799,
    quantity: 1,
    image: '/img/phones/apple-iphone-11-pro-max/gold/00.webp',
  },
];

export const App = () => {
  const [products, setProducts] = useState(initialProducts);

  const changeQuantity = (id: number, difference: number) => {
    setProducts(currentProducts => {
      const updatedProducts = currentProducts.map(product => {
        if (product.id !== id) {
          return product;
        }

        return {
          ...product,
          quantity: Math.max(1, product.quantity + difference),
        };
      });

      return updatedProducts;
    });
  };

  const removeProduct = (id: number) => {
    setProducts(currentProducts =>
      currentProducts.filter(product => product.id !== id),
    );
  };

  const clearCart = () => {
    setProducts([]);
  };

  const cartCount = products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  return (
    <div className="app">
      <Header cartCount={cartCount} />

      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />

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
    </div>
  );
};
