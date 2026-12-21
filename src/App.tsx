// import { Navigate, Route, Routes } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { Header } from './modules/shared/components/Header';
import { Footer } from './modules/shared/components/Footer';

import './App.scss';

export const App = () => {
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
