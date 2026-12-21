import { Link } from 'react-router-dom';
import { Reveal } from '../../../components/Reveal';
import { categories } from '../../../services/products';
import { getAssetPath } from '../../../utils/assets';
import { Category } from '../../../types';
import styles from './CategoryLinks.module.scss';

const images: Record<Category, string> = {
  phones: 'img/products/apple-iphone-17-pro/silver.webp',
  mac: 'img/products/apple-macbook-air-13-m5/skyblue.webp',
  tablets: 'img/products/apple-ipad-air-11-m4/blue.webp',
  accessories: 'img/products/apple-airpods-pro-3/white.webp',
};

interface CategoryLinksProps {
  counts: Partial<Record<Category, number>>;
}

export const CategoryLinks = ({ counts }: CategoryLinksProps) => (
  <ul className={styles.categories}>
    {categories.map((item, index) => (
      <li key={item.category}>
        <Reveal delay={index * 0.06} className={styles.reveal}>
          <Link to={item.path} className={styles.card}>
            <div className={styles.text}>
              <h3>{item.label}</h3>
              <p>{item.tagline}</p>
              <span className={styles.count}>
                {counts[item.category] ?? 0} models
              </span>
            </div>
            <img
              src={getAssetPath(images[item.category])}
              alt=""
              width={220}
              height={220}
              loading="lazy"
            />
          </Link>
        </Reveal>
      </li>
    ))}
  </ul>
);
