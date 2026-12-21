import { Link } from 'react-router-dom';
import { categories } from '../../services/products';
import { Icon } from '../Icon';
import styles from './Footer.module.scss';

const repositoryUrl = 'https://github.com/Banderos14/react_phone-catalog';

export const Footer = () => {
  const handleBack = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <span className={styles.logo}>Nice Gadgets</span>
            <p>Thoughtfully curated tech, delivered beautifully.</p>
          </div>
          <nav className={styles.column} aria-label="Shop">
            <h2>Shop</h2>
            {categories.map(item => (
              <Link key={item.category} to={item.path}>
                {item.label}
              </Link>
            ))}
          </nav>
          <nav className={styles.column} aria-label="Account">
            <h2>Your bag</h2>
            <Link to="/cart">Shopping bag</Link>
            <Link to="/favorites">Favorites</Link>
          </nav>
          <nav className={styles.column} aria-label="About">
            <h2>About</h2>
            <a href={repositoryUrl} target="_blank" rel="noreferrer">
              Source on GitHub
            </a>
            <a
              href="https://github.com/Banderos14"
              target="_blank"
              rel="noreferrer"
            >
              Contacts
            </a>
          </nav>
        </div>
        <div className={styles.legal}>
          <p className={styles.disclaimer}>
            A portfolio demo store. Not affiliated with Apple Inc. All product
            names and images are trademarks of their respective owners. No real
            orders are processed.
          </p>
          <p className={styles.credit}>
            Design &amp; development — Anton Shyshenko
          </p>
          <button type="button" className={styles.top} onClick={handleBack}>
            Back to top <Icon name="arrow-up" size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};
