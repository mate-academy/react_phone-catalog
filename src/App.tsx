import { Outlet } from 'react-router-dom';
import { Header } from './modules/shared/components/Header';
import { Footer } from './modules/shared/components/Footer';
import { ScrollToTop } from './modules/shared/components/ScrollToTop';
import './App.scss';

export const App = () => (
  <div className="app">
    <ScrollToTop />
    <Header />
    <main className="app__main">
      <Outlet />
    </main>
    <Footer />
  </div>
);
