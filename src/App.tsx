import './App.scss';
import './reset.scss';
import { Header } from './Components/Header/Header';
import { Route, Routes } from 'react-router-dom';
import { HomePage } from './Pages/HomePage';
import Footer from './Components/Footer/Footer';

export const App = () => (
  <div>
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* <Route path="/catalog" element={<CatalogPage />} /> */}
    </Routes>
    <Footer />
  </div>
);
