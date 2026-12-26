import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './modules/shared/components/Header';
import { Footer } from './modules/shared/components/Footer';

import './App.scss';

export const App = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <Header />

      <main className="App">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
