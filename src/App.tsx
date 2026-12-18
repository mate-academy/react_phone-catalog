import { Link, Route, Routes } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import './App.scss';

type PlaceholderPageProps = {
  title: string;
};

const PlaceholderPage = ({ title }: PlaceholderPageProps) => (
  <main className="page">
    <h1>{title}</h1>
    <p>This page is under development.</p>
  </main>
);

export const App = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="App">
      <header className="header">
        <Link to="/" className="header__logo">
          Phone Catalog
        </Link>

        <nav className="header__nav">
          <Link to="/">Home</Link>
          <Link to="/phones">Phones</Link>
          <Link to="/tablets">Tablets</Link>
          <Link to="/accessories">Accessories</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/cart">Cart</Link>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>

      <Routes>
        <Route path="/" element={<PlaceholderPage title="Home" />} />
        <Route path="/phones" element={<PlaceholderPage title="Phones" />} />
        <Route path="/tablets" element={<PlaceholderPage title="Tablets" />} />
        <Route
          path="/accessories"
          element={<PlaceholderPage title="Accessories" />}
        />
        <Route
          path="/favorites"
          element={<PlaceholderPage title="Favorites" />}
        />
        <Route path="/cart" element={<PlaceholderPage title="Cart" />} />
        <Route
          path="/product/:productId"
          element={<PlaceholderPage title="Product details" />}
        />
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Routes>
    </div>
  );
};
