import './App.scss';
import { Outlet } from 'react-router-dom';
import { Navigation } from './modules/shared/components/Navigation/Navigation';
import { Footer } from './modules/shared/components/Footer/Footer';

export const App = () => {
  return (
    <div className="App">
      <Navigation />

      <div className="app__content">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};
