import './styles/index.scss';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { HashRouter as Router } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';

const Root = () => (
  <Router>
    <FavoritesProvider>
      <App />
    </FavoritesProvider>
  </Router>
);

createRoot(document.getElementById('root') as HTMLElement).render(<Root />);
