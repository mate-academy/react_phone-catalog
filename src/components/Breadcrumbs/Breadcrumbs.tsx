import { Link } from 'react-router-dom';
import { ChevronRight, HomeIcon } from '../Icons';
import styles from './Breadcrumbs.module.scss';

type Crumb = { label: string; to?: string };

export const Breadcrumbs = ({ items }: { items: Crumb[] }) => (
  <nav className={styles.breadcrumbs} aria-label="Breadcrumbs">
    <Link to="/" className={styles.home} aria-label="Home">
      <HomeIcon />
    </Link>

    {items.map(item => (
      <span key={item.label} className={styles.item}>
        <ChevronRight className={styles.separator} />
        {item.to ? (
          <Link to={item.to} className={styles.link}>
            {item.label}
          </Link>
        ) : (
          <span className={styles.current}>{item.label}</span>
        )}
      </span>
    ))}
  </nav>
);
